'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { animate, motion, useMotionValue, useTransform } from 'motion/react';
import { useLenis } from '@/components/providers/smooth-scroll-provider';
import { markPreloaderRevealed } from '@/lib/preloader-store';
import { PRELOADER_SEEN_KEY } from '@/lib/preloader-key';

const MIN_DURATION_MS = 1400;
const MAX_WAIT_MS = 4000;
/** El hero arranca un poco después de que la cortina empieza a subir */
const REVEAL_OFFSET_MS = 250;
const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const;
const COUNT_EASE = [0.22, 1, 0.36, 1] as const;

function waitForLoad() {
  const fonts = document.fonts?.ready ?? Promise.resolve();
  const windowLoad =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise<void>((resolve) =>
          window.addEventListener('load', () => resolve(), { once: true }),
        );
  return Promise.all([fonts, windowLoad]);
}

/** Una vez por sesión y nunca con reduced motion (mismo criterio que el script inline del layout) */
function shouldSkip() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
  try {
    return sessionStorage.getItem(PRELOADER_SEEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function Preloader() {
  const t = useTranslations('preloader');
  const tHero = useTranslations('hero');
  const lenis = useLenis();

  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);

  const count = useMotionValue(0);
  const label = useTransform(count, (v) => Math.round(v).toString().padStart(3, '0'));
  const progress = useTransform(count, (v) => v / 100);

  // Decide si se muestra: una vez por sesión y no con reduced motion
  useEffect(() => {
    if (shouldSkip()) {
      markPreloaderRevealed();
      return;
    }

    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Avance visual hasta 99; el 100 se gana cuando todo cargó
    const toNinetyNine = animate(count, 99, {
      duration: MIN_DURATION_MS / 1000,
      ease: COUNT_EASE,
    });

    const minElapsed = new Promise<void>((r) => timers.push(setTimeout(r, MIN_DURATION_MS)));
    const loaded = Promise.race([
      waitForLoad(),
      new Promise<void>((r) => timers.push(setTimeout(r, MAX_WAIT_MS))),
    ]);

    Promise.all([minElapsed, loaded]).then(() => {
      if (cancelled) return;
      toNinetyNine.stop();
      animate(count, 100, { duration: 0.3, ease: 'easeOut' }).then(() => {
        if (cancelled) return;
        try {
          sessionStorage.setItem(PRELOADER_SEEN_KEY, '1');
        } catch {}
        setExiting(true);
        timers.push(setTimeout(markPreloaderRevealed, REVEAL_OFFSET_MS));
      });
    });

    return () => {
      cancelled = true;
      toNinetyNine.stop();
      timers.forEach(clearTimeout);
    };
  }, [count]);

  // Bloquea el scroll mientras el preloader está activo
  useEffect(() => {
    if (gone || shouldSkip()) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    lenis?.stop();
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [gone, lenis]);

  if (gone) return null;

  return (
    <motion.div
      id="preloader"
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[100] flex flex-col justify-between bg-foreground text-background p-6 lg:p-12 ${exiting ? 'pointer-events-none' : ''}`}
      initial={{ y: 0 }}
      animate={{ y: exiting ? '-100%' : 0 }}
      transition={{ duration: 0.9, ease: CURTAIN_EASE }}
      onAnimationComplete={() => {
        if (exiting) setGone(true);
      }}
    >
      <span className="sr-only">{t('loading')}</span>

      {/* Top: marca + estado */}
      <motion.div
        className="flex items-start justify-between gap-8 text-[11px] sm:text-[13px] uppercase tracking-[0.15em]"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6, ease: COUNT_EASE }}
        aria-hidden
      >
        <span className="font-bold lowercase tracking-[-0.02em] text-base sm:text-lg">
          {tHero('title')}
        </span>
        <span className="text-background/50">{t('loading')}</span>
      </motion.div>

      {/* Bottom: contador + barra */}
      <div aria-hidden>
        <motion.div
          className="flex items-end gap-4 mb-8"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7, ease: COUNT_EASE }}
        >
          <motion.span className="font-[family-name:var(--font-manrope)] font-black leading-[0.8] tracking-[-0.04em] tabular-nums text-[clamp(6rem,28vw,20rem)]">
            {label}
          </motion.span>
          <span className="mb-2 lg:mb-4 text-xl lg:text-4xl font-bold text-background/50">%</span>
        </motion.div>
        <div className="h-px w-full bg-background/15">
          <motion.div
            className="h-full w-full origin-left bg-background"
            style={{ scaleX: progress }}
          />
        </div>
      </div>
    </motion.div>
  );
}
