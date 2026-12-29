'use client';

import { useTranslations } from 'next-intl';
import { motion, useReducedMotion } from 'motion/react';
import { useState, useEffect, useCallback } from 'react';
import { Typewriter } from './typewriter';
import { DomainTypewriter } from './domain-typewriter';
import { HeroMinimalBackground } from './hero-minimal-background';
import { HeroCursorSpotlight } from './hero-cursor-spotlight';
import { HeroSkillsWindow } from './hero-skills-window';
import { HeroProfileWindow } from './hero-profile-window';
import { HeroPortraitPhoto } from './hero-portrait-photo';
import { HERO_SEQUENCE } from '@/data/hero-sequence';
import { usePreloaderRevealed } from '@/lib/preloader-store';

const EASE = HERO_SEQUENCE.ease;

export function Hero() {
  const t = useTranslations('hero');
  const tCommon = useTranslations('common');
  const shouldReduceMotion = useReducedMotion();

  const [mounted, setMounted] = useState(false);
  const [titleTyped, setTitleTyped] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const [showButtons, setShowButtons] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  const title = t('title');
  const services = t.raw('services') as string[];

  // La secuencia arranca cuando el preloader empieza a salir
  const preloaderRevealed = usePreloaderRevealed();
  useEffect(() => {
    if (preloaderRevealed) setMounted(true);
  }, [preloaderRevealed]);

  const handleTitleComplete = useCallback(() => {
    setTitleTyped(true);
  }, []);

  // Fases posteriores al título — orden fijo y escalonado
  useEffect(() => {
    if (!titleTyped) return;

    if (shouldReduceMotion) {
      setShowProfile(true);
      setShowServices(true);
      setShowDescription(true);
      setShowButtons(true);
      setShowScroll(true);
      return;
    }

    const ms = (s: number) => s * 1000;
    const timers = [
      setTimeout(() => setShowProfile(true), ms(HERO_SEQUENCE.profileWindow.afterTitle)),
      setTimeout(() => setShowServices(true), ms(HERO_SEQUENCE.services.afterTitle)),
      setTimeout(() => setShowDescription(true), ms(HERO_SEQUENCE.description.afterTitle)),
      setTimeout(() => setShowButtons(true), ms(HERO_SEQUENCE.buttons.afterTitle)),
      setTimeout(() => setShowScroll(true), ms(HERO_SEQUENCE.scroll.afterTitle)),
    ];

    return () => timers.forEach(clearTimeout);
  }, [titleTyped, shouldReduceMotion]);

  const handleContactClick = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="relative min-h-[100svh] lg:min-h-screen flex items-center justify-center bg-background overflow-hidden"
    >
      <div className="absolute inset-0">
        <HeroMinimalBackground />
      </div>

      <HeroCursorSpotlight targetId="hero" />

      {/* 2. skills.ts — entra primero entre las ventanas */}
      <HeroSkillsWindow
        position="top-left"
        delay={HERO_SEQUENCE.skillsWindow.enter}
        active={mounted || !!shouldReduceMotion}
      />

      {/* 4. profile.ts — después del título */}
      <HeroProfileWindow
        position="bottom-right"
        delay={HERO_SEQUENCE.profileWindow.shellDelay}
        active={showProfile}
      />

      {/* Foto — reemplaza el glifo de laptop en puntos, entra temprano */}
      <HeroPortraitPhoto
        delay={HERO_SEQUENCE.halftoneLaptop.enter + 0.3}
        active={mounted || !!shouldReduceMotion}
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-20 pb-32 sm:pt-24 sm:pb-28 lg:py-32">
        <div className="text-center">
          {/* Foto — solo mobile/tablet, la versión flotante de desktop está oculta acá */}
          <motion.div
            className="lg:hidden mb-6 flex justify-center"
            initial={{ opacity: 0, scale: 0.85, rotate: -6, y: 10 }}
            animate={mounted ? { opacity: 1, scale: 1, rotate: -3, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          >
            <div className="relative w-[5.5rem] sm:w-[6.5rem] border-[3px] border-background bg-background shadow-xl">
              <div className="relative aspect-square overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element -- imagen dithered: pixelated evita el suavizado/moiré del optimizador */}
                <img
                  src="/felipe-halftone-portrait.png"
                  alt="Felipe Gutiérrez"
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ imageRendering: 'pixelated' }}
                />
              </div>
            </div>
          </motion.div>

          {/* 3. Título */}
          <motion.h1
            id="hero-heading"
            initial={{ opacity: 0 }}
            animate={mounted ? { opacity: 1 } : {}}
            transition={{
              duration: 0.35,
              ease: EASE,
            }}
            className="mb-8 lg:mb-12 min-h-[1.1em] flex justify-center select-none"
          >
            <span className="relative inline-flex justify-center px-4 py-4 sm:px-8 sm:py-5 lg:px-14 lg:py-9 max-w-full">
              <span
                className="absolute -inset-x-4 -inset-y-2 lg:-inset-x-6 lg:-inset-y-3 rounded-[2rem] bg-foreground/[0.04] blur-2xl pointer-events-none"
                aria-hidden
              />
              <span
                className="absolute inset-0 rounded-3xl border border-foreground/[0.05] bg-background/25 backdrop-blur-[2px] pointer-events-none"
                aria-hidden
              />

              <span className="relative text-[clamp(1.75rem,6.5vw,3rem)] lg:text-[clamp(2.75rem,5.5vw,4.75rem)] font-black leading-[0.95] tracking-[-0.03em] lowercase text-foreground px-2 [text-shadow:0_1px_0_rgba(0,0,0,0.06),0_8px_28px_rgba(0,0,0,0.07),0_0_1px_rgba(0,0,0,0.9)]">
                {mounted ? (
                  <DomainTypewriter
                    text={title}
                    speed={HERO_SEQUENCE.title.charSpeed}
                    startDelay={HERO_SEQUENCE.title.enter * 1000}
                    onComplete={handleTitleComplete}
                  />
                ) : (
                  <span className="invisible" aria-hidden>
                    {title}
                  </span>
                )}
              </span>
            </span>
            <span className="sr-only">{t('seoTagline')}</span>
          </motion.h1>

          {/* 5. Subtítulo servicios */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={showServices ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-foreground/90 mb-8 lg:mb-16 font-medium tracking-tight min-h-[2.5em] flex items-center justify-center px-2"
          >
            {showServices && (
              <Typewriter
                words={services}
                delay={HERO_SEQUENCE.servicesWordPause}
              />
            )}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={showDescription ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="text-sm lg:text-base text-foreground/55 leading-relaxed max-w-2xl mx-auto mb-8 lg:mb-14 px-2 sm:px-4 text-center"
          >
            {showDescription && t('description')}
          </motion.p>

          {/* 6. CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={showButtons ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center"
          >
            <motion.a
              href="/Felipe_Gutierrez_CV_QA_Engineer.pdf"
              download="Felipe_Gutierrez_CV_QA_Engineer.pdf"
              className="group relative px-10 py-4 lg:px-12 lg:py-5 bg-foreground text-background text-sm lg:text-base uppercase tracking-[0.15em] font-medium overflow-hidden inline-block"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">{t('ctaDownload')}</span>
              <motion.div
                className="absolute inset-0 bg-background"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
                style={{ originX: 0 }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-foreground text-sm lg:text-base uppercase tracking-[0.15em] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {t('ctaDownload')}
              </span>
            </motion.a>

            <motion.button
              onClick={handleContactClick}
              className="group relative px-10 py-4 lg:px-12 lg:py-5 border-2 border-foreground bg-background text-foreground text-sm lg:text-base uppercase tracking-[0.15em] font-medium overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="relative z-10">{t('ctaContact')}</span>
              <motion.div
                className="absolute inset-0 bg-foreground"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.4 }}
                style={{ originX: 0 }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-background text-sm lg:text-base uppercase tracking-[0.15em] font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {t('ctaContact')}
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* 7. Scroll */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={showScroll ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.8, ease: EASE }}
        className="absolute bottom-8 lg:bottom-12 left-1/2 -translate-x-1/2 cursor-pointer z-20"
        onClick={() => {
          const servicesSection = document.querySelector('#services');
          servicesSection?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <motion.div
          className="flex flex-col items-center gap-3"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.p
            className="text-xs font-medium uppercase tracking-[0.2em] text-foreground/50"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {tCommon('scroll')}
          </motion.p>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            className="text-foreground/50"
            aria-hidden
          >
            <path
              d="M10 4V16M10 16L16 10M10 16L4 10"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}
