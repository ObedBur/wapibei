import { Injectable, Logger } from '@nestjs/common';

interface CacheEntry<T> {
  /** A partir de cette date, la valeur est perimee : on la sert quand meme et on rafraichit en arriere-plan. */
  staleAt: number;
  /** Date de perimation reelle : apres celle-ci, la valeur n'est plus servie. */
  expiresAt: number;
  value: T;
}

interface TrackedTask {
  ttlMs: number;
  factory: () => Promise<unknown>;
}

/**
 * Declenche le rafraichissement en arriere-plan a 40 % du TTL.
 * Ex. TTL 3 min -> la valeur devient "stale" a 1 min 12, ce qui laisse plus
 * d'une minute de marge avant expiration pour rafraichir sans blocage.
 */
const STALE_RATIO = 0.4;

/**
 * Nombre maximum de fabriques executees simultanement. Sans cette limite,
 * un rafraichissement de 15 clefs en parallele sature le pool de connexions
 * Prisma et fait patienter les requetes utilisateur (pics mesures ~1,6 s).
 */
const MAX_CONCURRENT_REFRESH = 3;

/**
 * Garde-fou memoire : les clefs les plus anciennes (sans lecture) sont evictees.
 * Empeche les clefs par utilisateur (recommandations) de grossir indefiniment.
 */
const MAX_TRACKED_KEYS = 1000;

/**
 * Cache memoire applicatif avec lecture "stale-while-revalidate".
 *
 * - friche : renvoyee immediatement, rafraichie en tache de fond ;
 * - perimee : renvoyee immediatement, rafraichie en tache de fond ;
 * - absente : fabrique executee en synchrone (premiere passe uniquement).
 *
 * Les fabriques sont enregistree a la premiere lecture afin de pouvoir etre
 * rejouees sans requete entrante (cf. CacheWarmupService).
 */
@Injectable()
export class AppCacheService {
  private readonly logger = new Logger(AppCacheService.name);
  private readonly store = new Map<string, CacheEntry<unknown>>();
  private readonly tasks = new Map<string, TrackedTask>();
  private readonly inFlight = new Map<string, Promise<unknown>>();

  private activeRefreshes = 0;
  private readonly refreshQueue: Array<() => void> = [];

  get<T>(key: string): T | null {
    const entry = this.store.get(key);

    if (!entry) {
      return null;
    }

    const now = Date.now();

    if (now > entry.expiresAt) {
      this.store.delete(key);
      return null;
    }

    // Stale-while-revalidate : on renvoie la valeur courante aussitot et on
    // lance le rafraichissement en tache de fond (dedoublonne par inFlight).
    if (now > entry.staleAt && this.tasks.has(key)) {
      void this.refresh(key).catch((error) => {
        this.logger.warn(
          `Rafraichissement arriere-plan echoue pour "${key}" : ${(error as Error)?.message ?? error}`,
        );
      });
    }

    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs: number): T {
    const now = Date.now();

    this.store.set(key, {
      value,
      staleAt: now + ttlMs * STALE_RATIO,
      expiresAt: now + ttlMs,
    });

    return value;
  }

  async getOrSet<T>(key: string, ttlMs: number, factory: () => Promise<T>): Promise<T> {
    this.track(key, ttlMs, factory);

    const cached = this.get<T>(key);

    if (cached !== null) {
      return cached;
    }

    return (await this.refresh<T>(key)) as T;
  }

  invalidate(keyPrefix: string) {
    for (const key of this.store.keys()) {
      if (key.startsWith(keyPrefix)) {
        this.store.delete(key);
      }
    }
  }

  /** Nombre de clefs dont la fabrique est connue (diagnostic). */
  get trackedKeyCount(): number {
    return this.tasks.size;
  }

  /**
   * Enregistre la fabrique d'une clef afin de pouvoir la rejouer sans requete
   * entrante. Appele automatiquement par getOrSet a la premiere lecture.
   *
   * Attention : la fabrique ne doit PAS rappeler getOrSet sur la meme clef,
   * sinon on boucle sur la promesse en cours (inFlight) et on deadlock.
   */
  private track(key: string, ttlMs: number, factory: () => Promise<unknown>): void {
    // Supprime puis reinsere : Map conserve l'ordre d'insertion, cela replace
    // la clef en fin et donne un eviction de type LRU au moment du depassement.
    if (this.tasks.has(key)) {
      this.tasks.delete(key);
    }
    this.tasks.set(key, { ttlMs, factory });

    if (this.tasks.size > MAX_TRACKED_KEYS) {
      const oldest = this.tasks.keys().next();
      if (!oldest.done) {
        this.tasks.delete(oldest.value);
      }
    }
  }

  /**
   * Execute la fabrique de la clef. Si un rafraichissement est deja en cours,
   * renvoie la meme promesse pour eviter les requetes en double.
   */
  private refresh<T>(key: string): Promise<T> {
    const task = this.tasks.get(key);

    if (!task) {
      return Promise.reject(new Error(`Aucune fabrique enregistree pour la clef "${key}"`));
    }

    const pending = this.inFlight.get(key);
    if (pending) {
      return pending as Promise<T>;
    }

    const promise = (async () => {
      await this.acquireRefreshSlot();
      try {
        const value = await task.factory();
        return this.set(key, value, task.ttlMs) as T;
      } finally {
        this.releaseRefreshSlot();
        this.inFlight.delete(key);
      }
    })();

    this.inFlight.set(key, promise);
    return promise;
  }

  /** Semaphore simple : au plus MAX_CONCURRENT_REFRESH fabriques a la fois. */
  private acquireRefreshSlot(): Promise<void> {
    if (this.activeRefreshes < MAX_CONCURRENT_REFRESH) {
      this.activeRefreshes++;
      return Promise.resolve();
    }

    return new Promise<void>((resolve) => {
      this.refreshQueue.push(resolve);
    });
  }

  private releaseRefreshSlot(): void {
    const next = this.refreshQueue.shift();

    if (next) {
      // Transfert direct du creneau : activeRefreshes reste inchange.
      next();
    } else {
      this.activeRefreshes--;
    }
  }
}
