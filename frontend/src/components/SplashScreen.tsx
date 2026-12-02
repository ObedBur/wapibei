'use client';

import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export interface SplashScreenProps {
  /**
   * Durée d'affichage en millisecondes avant la disparition automatique.
   * Par défaut: 1600 ms. Si <= 0, le splash screen reste affiché tant que `show` est vrai.
   */
  duration?: number;
  /**
   * Contrôle direct de la visibilité (mode contrôlé).
   * Par défaut: true.
   */
  show?: boolean;
  /**
   * Callback appelé lorsque l'animation de sortie est terminée.
   */
  onFinish?: () => void;
  /**
   * Si true, s'affiche en overlay fixe au premier plan (z-index 999999).
   * Si false, s'affiche comme un bloc pleine page dans le flux du document.
   * Par défaut: true.
   */
  fullScreen?: boolean;
  /**
   * Permet à l'utilisateur de cliquer (ou appuyer sur Échap) pour fermer immédiatement.
   * Par défaut: true.
   */
  dismissOnClick?: boolean;
  /**
   * Classes CSS additionnelles pour le conteneur.
   */
  className?: string;
}

const BAG_HANDLE_PATH =
  'M28 26C28 19.3726 33.3726 14 40 14C46.6274 14 52 19.3726 52 26';

const BAG_BODY_PATH =
  'M16 26C16 24.8954 16.8954 24 18 24H62C63.1046 24 64 24.8954 64 26L67.2 64.4C67.545 68.5401 64.2711 72 60.1171 72H19.8829C15.7289 72 12.455 68.5401 12.8 64.4L16 26ZM26.5 39H31.5L36.2 55.5L40 43.5L43.8 55.5L48.5 39H53.5L46.5 61H41.5L38 50.5L34.5 61H29.5L26.5 39Z';

/** Courbe "ease-out expo" douce, utilisée pour tous les mouvements d'entrée. */
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Logo WapiBei officiel du SplashScreen
 * Composé du sac shopping officiel avec le W évidé et du mot-symbole Clash Display.
 */
export function WapiBeiSplashLogo({
  className = 'w-20 h-20',
  textClassName = 'text-[36px]',
  showText = true,
  animated = false,
  exiting = false,
}: {
  className?: string;
  textClassName?: string;
  showText?: boolean;
  animated?: boolean;
  /** Si true (avec animated), le logo se soulève légèrement avant le fondu global. */
  exiting?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;

  const rawId = useId();
  const clipId = `wapibei-clip-${rawId.replace(/:/g, '')}`;
  const gradientId = `wapibei-shine-${rawId.replace(/:/g, '')}`;

  return (
    <motion.div
      role="img"
      aria-label="WapiBei"
      className={`flex flex-col items-center justify-center gap-5 select-none ${
        animated ? '' : 'animate-in fade-in zoom-in-95 duration-500'
      }`}
      initial={false}
      animate={
        shouldAnimate
          ? exiting
            ? { y: -10, opacity: 0 }
            : { y: 0, opacity: 1 }
          : undefined
      }
      transition={
        shouldAnimate ? { duration: 0.35, ease: [0.4, 0, 1, 1] } : undefined
      }
    >
      <div className="relative">
        {/* Ombre au sol : dégradé radial (pas de blur, plus léger à rendre sur mobile) */}
        {shouldAnimate && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-3 flex justify-center"
          >
            <motion.div
              className="h-2.5 w-3/5 rounded-full"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(110,45,0,0.38), rgba(110,45,0,0))',
              }}
              initial={{ scaleX: 0.5, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25, ease: EASE_OUT }}
            />
          </div>
        )}

        <motion.svg
          className={`block text-white ${className}`}
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          initial={shouldAnimate ? { y: -40, opacity: 0, scale: 0.96 } : false}
          animate={shouldAnimate ? { y: 0, opacity: 1, scale: 1 } : undefined}
          transition={
            shouldAnimate
              ? {
                  y: { type: 'spring', stiffness: 170, damping: 20, mass: 1 },
                  scale: { type: 'spring', stiffness: 170, damping: 20, mass: 1 },
                  opacity: { duration: 0.25, ease: 'easeOut' },
                }
              : undefined
          }
        >
          {shouldAnimate && (
            <defs>
              <clipPath id={clipId}>
                <path clipRule="evenodd" fillRule="evenodd" d={BAG_BODY_PATH} />
              </clipPath>
              <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#F5A25D" stopOpacity="0" />
                <stop offset="0.5" stopColor="#F5A25D" stopOpacity="0.55" />
                <stop offset="1" stopColor="#F5A25D" stopOpacity="0" />
              </linearGradient>
            </defs>
          )}

          {/* Anse du sac */}
          <motion.path
            d={BAG_HANDLE_PATH}
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            initial={shouldAnimate ? { pathLength: 0, opacity: 0 } : false}
            animate={shouldAnimate ? { pathLength: 1, opacity: 1 } : undefined}
            transition={
              shouldAnimate
                ? {
                    pathLength: { duration: 0.35, delay: 0.3, ease: EASE_OUT },
                    opacity: { duration: 0.05, delay: 0.3 },
                  }
                : undefined
            }
          />

          {/* Corps du sac trapézoïdal avec lettrine W évidée */}
          <path
            clipRule="evenodd"
            fillRule="evenodd"
            d={BAG_BODY_PATH}
            fill="#FFFFFF"
          />

          {/* Reflet : un seul passage, limité à la forme du sac */}
          {shouldAnimate && (
            <g clipPath={`url(#${clipId})`}>
              <g transform="skewX(-20)">
                <motion.rect
                  y={0}
                  width={26}
                  height={80}
                  fill={`url(#${gradientId})`}
                  initial={{ x: -40 }}
                  animate={{ x: 100 }}
                  transition={{ duration: 0.55, delay: 0.7, ease: 'easeInOut' }}
                />
              </g>
            </g>
          )}
        </motion.svg>
      </div>

      {/* Titre WapiBei : chorégraphie typographique "Wapi" -> "Bei" + trait signature GPU-composited */}
      {showText && (
        <div className="flex flex-col items-center">
          <div className="flex items-baseline overflow-hidden px-[0.08em] pb-[0.18em] -mx-[0.08em] -mb-[0.18em]">
            <motion.span
              className={`inline-block text-white font-bold leading-none select-none ${textClassName}`}
              style={{ fontFamily: "var(--font-clash), 'Clash Display', sans-serif" }}
              initial={
                shouldAnimate
                  ? { y: '118%', skewY: 5, opacity: 0, letterSpacing: '0.04em' }
                  : false
              }
              animate={
                shouldAnimate
                  ? exiting
                    ? { y: -8, opacity: 0, letterSpacing: '-0.02em' }
                    : { y: '0%', skewY: 0, opacity: 1, letterSpacing: '-0.025em' }
                  : undefined
              }
              transition={
                shouldAnimate
                  ? exiting
                    ? { duration: 0.28, ease: [0.4, 0, 1, 1] }
                    : {
                        y: { duration: 0.62, delay: 0.36, ease: EASE_OUT },
                        skewY: { duration: 0.62, delay: 0.36, ease: EASE_OUT },
                        letterSpacing: { duration: 0.72, delay: 0.36, ease: EASE_OUT },
                        opacity: { duration: 0.22, delay: 0.36 },
                      }
                  : undefined
              }
            >
              Wapi
            </motion.span>
            <motion.span
              className={`inline-block text-[#FFF4EA] font-bold leading-none select-none ${textClassName}`}
              style={{ fontFamily: "var(--font-clash), 'Clash Display', sans-serif" }}
              initial={
                shouldAnimate
                  ? { y: '118%', skewY: 5, opacity: 0, letterSpacing: '0.04em' }
                  : false
              }
              animate={
                shouldAnimate
                  ? exiting
                    ? { y: -12, opacity: 0, letterSpacing: '-0.02em' }
                    : { y: '0%', skewY: 0, opacity: 1, letterSpacing: '-0.025em' }
                  : undefined
              }
              transition={
                shouldAnimate
                  ? exiting
                    ? { duration: 0.28, delay: 0.04, ease: [0.4, 0, 1, 1] }
                    : {
                        y: { duration: 0.62, delay: 0.48, ease: EASE_OUT },
                        skewY: { duration: 0.62, delay: 0.48, ease: EASE_OUT },
                        letterSpacing: { duration: 0.72, delay: 0.48, ease: EASE_OUT },
                        opacity: { duration: 0.22, delay: 0.48 },
                      }
                  : undefined
              }
            >
              Bei
            </motion.span>
          </div>

          {/* Trait de soulignement cinétique : trace de gauche à droite puis se pose */}
          {shouldAnimate && (
            <div className="mt-2.5 h-[2px] w-20 overflow-hidden">
              <motion.div
                aria-hidden="true"
                className="h-full w-full bg-white/85"
                style={{ originX: 0 }}
                initial={{ scaleX: 0, opacity: 0 }}
                animate={
                  exiting
                    ? { scaleX: 0, opacity: 0, originX: 1 }
                    : { scaleX: [0, 1, 0.42], opacity: [0, 1, 0.75] }
                }
                transition={
                  exiting
                    ? { duration: 0.22, ease: 'easeIn' }
                    : {
                        duration: 0.85,
                        delay: 0.68,
                        times: [0, 0.5, 1],
                        ease: EASE_OUT,
                      }
                }
              />
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
}

/**
 * SplashScreen mobile & responsive pour WapiBei.
 * S'affiche en superposition sans bloquer l'hydratation ni le rendu de la page.
 */
export function SplashScreen({
  duration = 1800,
  show = true,
  onFinish,
  fullScreen = true,
  dismissOnClick = true,
  className = '',
}: SplashScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isClosing, setIsClosing] = useState(false);
  const [isHidden, setIsHidden] = useState(!show);
  const dismissTimerRef = useRef<number | null>(null);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  const startDismiss = useCallback(() => {
    if (dismissTimerRef.current !== null) return;
    setIsClosing(true);
    dismissTimerRef.current = window.setTimeout(() => {
      setIsHidden(true);
      onFinishRef.current?.();
    }, 450);
  }, []);

  useEffect(() => {
    if (!show) {
      const t = window.setTimeout(startDismiss, 0);
      return () => window.clearTimeout(t);
    }

    const effectiveDuration = prefersReducedMotion ? Math.min(duration, 400) : duration;
    if (!effectiveDuration || effectiveDuration <= 0) return;

    const closeTimer = window.setTimeout(() => {
      setIsClosing(true);
    }, effectiveDuration);

    const hideTimer = window.setTimeout(() => {
      setIsHidden(true);
      onFinishRef.current?.();
    }, effectiveDuration + 450);

    return () => {
      window.clearTimeout(closeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [duration, prefersReducedMotion, show, startDismiss]);

  useEffect(() => {
    if (!dismissOnClick || isHidden) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') startDismiss();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [dismissOnClick, isHidden, startDismiss]);

  useEffect(() => {
    return () => {
      if (dismissTimerRef.current !== null) {
        window.clearTimeout(dismissTimerRef.current);
      }
    };
  }, []);

  if (isHidden) return null;

  return (
    <div
      id="wapibei-splash-screen"
      onClick={dismissOnClick ? startDismiss : undefined}
      className={`${
        fullScreen ? 'fixed inset-0 z-[999999]' : 'relative w-full min-h-screen'
      } flex flex-col items-center justify-center bg-[#E67E22] text-white pt-safe pb-safe select-none overflow-hidden ${
        dismissOnClick ? 'cursor-pointer' : ''
      } transition-all duration-500 ease-in-out ${
        isClosing ? 'opacity-0 pointer-events-none scale-[1.02]' : 'opacity-100 scale-100'
      } ${className}`}
      role="status"
      aria-label="WapiBei"
    >
      {/* Profondeur : halo lumineux derrière le logo + légère vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,255,255,0.16), rgba(255,255,255,0) 55%), radial-gradient(circle at 50% 120%, rgba(120,50,0,0.18), rgba(120,50,0,0) 60%)',
        }}
      />
      <div
        className={`relative transition-all duration-500 ease-out transform ${
          isClosing ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <WapiBeiSplashLogo animated exiting={isClosing} />
      </div>
    </div>
  );
}

export default SplashScreen;
