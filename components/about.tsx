'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'motion/react';
import Image from 'next/image';
import { CountUp } from './count-up';
import { getAboutCertificationMeta } from '@/data/about-certifications';

export function About() {
  const t = useTranslations('about');

  const stats = t.raw('stats') as Array<{
    value: string;
    suffix: string;
    label: string;
  }>;

  const certifications = t.raw('certifications.items') as Array<{
    id: string;
    title: string;
    institution: string;
    period: string;
    alt: string;
  }>;

  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 lg:py-48 bg-background relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-[0.015]">
        <div className="absolute top-1/4 left-0 w-1/2 h-px bg-foreground" />
        <div className="absolute bottom-1/4 right-0 w-1/2 h-px bg-foreground" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="mb-16 lg:mb-32 grid lg:grid-cols-[1fr_auto] lg:gap-16 xl:gap-24 items-end">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 lg:w-16 h-px bg-foreground/30" />
              <p className="text-xs lg:text-sm uppercase tracking-[0.25em] text-foreground/40 font-medium">
                {t('subtitle')}
              </p>
            </div>

            <h2
              id="about-heading"
              className="font-[family-name:var(--font-manrope)] text-[clamp(2.5rem,10vw,4rem)] lg:text-[clamp(4rem,8vw,7rem)] font-black tracking-tighter leading-[0.9] mb-8 lg:mb-16"
            >
              {t('title')}
            </h2>

            <motion.p
              className="text-lg lg:text-2xl xl:text-3xl text-foreground/60 leading-relaxed max-w-4xl"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {t('description')}
            </motion.p>
          </motion.div>

          {/* Retrato halftone */}
          <motion.div
            className="w-[10rem] sm:w-[12rem] lg:w-[13rem] xl:w-[15rem] shrink-0 mx-auto lg:mx-0 mt-8 lg:mt-0"
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative aspect-square border border-foreground/10 overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element -- imagen dithered: pixelated evita el suavizado/moiré del optimizador */}
              <img
                src="/felipe-halftone-portrait.png"
                alt="Felipe Gutiérrez"
                className="absolute inset-0 h-full w-full object-cover"
                style={{ imageRendering: 'pixelated' }}
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.15em] text-foreground/40 text-center lg:text-left">
              Felipe Gutiérrez — Montevideo, UY
            </p>
          </motion.div>
        </div>

        {/* Stats grid editorial */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="relative group overflow-hidden"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
            >
              {/* Background number */}
              <div className="absolute -top-12 sm:-top-16 lg:-top-12 left-0 text-[56px] sm:text-[88px] lg:text-[160px] font-black text-foreground/[0.02] select-none -z-10">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Line */}
              <motion.div
                className="w-12 lg:w-16 h-0.5 bg-foreground/20 mb-6 lg:mb-8 group-hover:bg-foreground/40 group-hover:w-24 transition-all duration-300"
                initial={{ width: 0 }}
                whileInView={{ width: '4rem' }}
                viewport={{ once: true }}
                transition={{
                  duration: 1,
                  delay: index * 0.1 + 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* Counter */}
              <div className="mb-4">
                <CountUp 
                  end={parseInt(stat.value)} 
                  suffix={stat.suffix}
                  duration={2}
                  className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold"
                />
              </div>

              {/* Label */}
              <p className="text-xs sm:text-sm lg:text-base text-foreground/50 uppercase tracking-[0.15em] group-hover:text-foreground/70 transition-colors">
                {stat.label}
              </p>

              {/* Mini barcode */}
              <motion.div
                className="flex gap-0.5 mt-6"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.8 }}
              >
                {[12, 18, 14, 20, 16, 22].map((height, i) => (
                  <div
                    key={i}
                    className="w-0.5 bg-foreground/20"
                    style={{ height: `${height}px` }}
                  />
                ))}
              </motion.div>

              {/* Corner accent */}
              <motion.div
                className="absolute top-0 right-0 w-12 h-12 border-t border-r border-foreground/0 group-hover:border-foreground/10 transition-colors"
                initial={{ scale: 0, rotate: 45 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1 + 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Formación: diplomas */}
        <div className="mt-24 lg:mt-32">
          <motion.div
            className="flex items-center gap-4 mb-8 lg:mb-16"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="w-12 lg:w-16 h-px bg-foreground/30" />
            <h3 className="text-xs lg:text-sm uppercase tracking-[0.25em] text-foreground/40 font-medium">
              {t('certifications.label')}
            </h3>
          </motion.div>

          <ul className="grid md:grid-cols-2 gap-12 lg:gap-12">
            {certifications.map((cert, index) => {
              const meta = getAboutCertificationMeta(cert.id);
              if (!meta) return null;

              return (
                <motion.li
                  key={cert.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={meta.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/cert block"
                  >
                    <motion.div
                      className="relative overflow-hidden border border-foreground/10 shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={meta.image}
                        alt={cert.alt}
                        width={meta.width}
                        height={meta.height}
                        loading="lazy"
                        quality={90}
                        className="w-full h-auto transition-transform duration-700 group-hover/cert:scale-[1.02]"
                        sizes="(max-width: 768px) 92vw, 45vw"
                      />
                      <span className="absolute bottom-4 right-4 bg-background/95 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.15em] font-medium border border-foreground/10 opacity-0 group-hover/cert:opacity-100 transition-opacity duration-300">
                        {t('certifications.view')}
                      </span>
                    </motion.div>

                    <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
                      <p className="text-lg lg:text-2xl font-bold tracking-tight">{cert.title}</p>
                      <p className="text-xs lg:text-sm uppercase tracking-[0.15em] text-foreground/50 tabular-nums">
                        {cert.period}
                      </p>
                    </div>
                    <p className="mt-2 text-sm text-foreground/50">{cert.institution}</p>
                  </a>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
