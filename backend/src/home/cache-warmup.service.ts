import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { CategoriesService } from '../categories/categories.service';
import { SellersService } from '../sellers/sellers.service';
import { ContentService } from '../content/content.service';
import { ProductsService } from '../products/products.service';

/**
 * Intervalles de rafraichissement. Doit rester inferieur au seuil "stale"
 * (40 % du TTL le plus court, soit 1 min 12 pour les produits home) afin que
 * la valeur soit rafraichie en arriere-plan bien avant son expiration.
 */
const SWEEP_INTERVAL_MS = 30 * 1000;

/** Limites alignees sur HomeController.getHomeSections. */
const HOME_PRODUCTS_LIMIT = 60;
const SECTION_LIMIT = 12;
const LANGS = ['fr', 'en', 'sw'] as const;

/**
 * Maintient les entrees de la page d'accueil chaudes en memoire.
 *
 * Sans ce service, l'expiration du TTL (3 min) est payee par le premier
 * visiteur suivant : mesures de 930 ms a 3,2 s sur /home/sections.
 * Ici, les memes methodes de services sont rappelees en tache de fond toutes
 * les 60 s ; getOrSet renvoie l'entree friche sans requete et la rafraichit
 * en arriere-plan lorsqu'elle devient "stale".
 */
@Injectable()
export class CacheWarmupService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(CacheWarmupService.name);
  private timer: ReturnType<typeof setInterval> | null = null;
  private sweeping = false;

  constructor(
    private readonly categoriesService: CategoriesService,
    private readonly sellersService: SellersService,
    private readonly contentService: ContentService,
    private readonly productsService: ProductsService,
  ) {}

  async onModuleInit(): Promise<void> {
    // Première passe attendue : Nest ne commence à écouter qu'une fois le
    // cache chaud, donc le tout premier visiteur ne paie pas la requête froide.
    await this.sweep('demarrage');

    this.timer = setInterval(() => {
      void this.sweep('periode');
    }, SWEEP_INTERVAL_MS);
  }

  onModuleDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private async sweep(reason: string): Promise<void> {
    if (this.sweeping) {
      return;
    }

    this.sweeping = true;
    const startedAt = Date.now();

    try {
      const results = await Promise.allSettled([
        this.categoriesService.findAll(),
        this.sellersService.findActiveVendors(),
        this.contentService.getHomepageContent(),
        ...LANGS.flatMap((lang) => [
          this.productsService.getHomeProducts(HOME_PRODUCTS_LIMIT, lang),
          this.productsService.getDeals(SECTION_LIMIT, lang),
          this.productsService.getNewArrivals(SECTION_LIMIT, lang),
          this.productsService.getBestSellers(SECTION_LIMIT, lang),
        ]),
      ]);

      const failures = results.filter(
        (result): result is PromiseRejectedResult => result.status === 'rejected',
      );

      for (const failure of failures) {
        this.logger.warn(
          `Prechauffage (${reason}) echoue : ${(failure.reason as Error)?.message ?? failure.reason}`,
        );
      }

      this.logger.log(
        `Prechauffage (${reason}) termine en ${Date.now() - startedAt} ms, ` +
          `${results.length - failures.length}/${results.length} entrees chaudes`,
      );
    } finally {
      this.sweeping = false;
    }
  }
}
