import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { getPhotoById } from '../data/photos';
import { weddingConfig } from '../data/weddingConfig';
import { ButterflyAccent, FloralCornerSprig, GoldDivider, MandalaHalo } from './Ornaments';

interface HeroSectionProps {
  reducedMotion: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ reducedMotion }) => {
  const containerRef = useRef<HTMLElement>(null);
  const heroCenter = getPhotoById('DSC09872');
  const heroLeft = getPhotoById('DSC09839');
  const heroRight = getPhotoById('DSC09822');

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 70, damping: 20 });
  const sy = useSpring(my, { stiffness: 70, damping: 20 });

  const centerRotateY = useTransform(sx, [-0.5, 0.5], [-4.5, 4.5]);
  const centerRotateX = useTransform(sy, [-0.5, 0.5], [3.5, -3.5]);
  const sideShiftX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const rightShiftX = useTransform(sideShiftX, (v) => -v);
  const sideShiftY = useTransform(sy, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen overflow-hidden bg-white pb-20 pt-10 md:pt-32 lg:pt-36"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 18% 18%, rgba(249,220,232,0.52) 0%, transparent 50%), radial-gradient(ellipse at 82% 20%, rgba(243,229,195,0.42) 0%, transparent 48%), linear-gradient(180deg, #FFFFFF 0%, #FFF9FB 100%)',
      }}
    >
      {/* Background delicate Mandala halo */}
      <div className="pointer-events-none absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2 opacity-55">
        <MandalaHalo className="h-[520px] w-[520px] sm:h-[780px] sm:w-[780px]" />
      </div>

      {/* Corner botanical sprays */}
      <FloralCornerSprig className="pointer-events-none absolute -left-8 top-0 w-40 opacity-75 animate-bloom-soft sm:w-56 md:top-12 md:w-64" />
      <FloralCornerSprig
        flip
        className="pointer-events-none absolute -right-8 top-0 w-40 opacity-75 animate-float-reverse sm:w-56 md:top-12 md:w-64"
      />

      {/* Animated colorful butterflies */}
      <ButterflyAccent
        palette="pink"
        variant="a"
        size={46}
        withSparkles
        className="absolute left-[7%] top-[34%] hidden md:block opacity-90"
      />
      <ButterflyAccent
        palette="lavender"
        variant="b"
        size={40}
        withSparkles
        className="absolute right-[8%] top-[28%] hidden md:block opacity-90"
      />

      <div className="relative z-20 mx-auto flex max-w-7xl flex-col items-center px-4 sm:px-8">
        {/* Primary Hero Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
          className="w-full text-center"
        >
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.34em] text-gold-deep sm:text-xs">
            {weddingConfig.occasionTitle}
          </p>

          <GoldDivider className="my-4" />

          <h1
            className="font-display font-couple-burgundy mx-auto text-[clamp(1.65rem,5vw,4.6rem)] font-extrabold uppercase leading-[1.12] tracking-[0.06em] sm:tracking-[0.08em]"
            style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
          >
            <span className="inline-block whitespace-nowrap">
              {weddingConfig.groom.shortName}
            </span>{' '}
            <span className="font-gold-ampersand inline-block px-1 text-[0.72em] font-bold tracking-[0.14em] sm:px-2">
              WEDS
            </span>{' '}
            <span className="inline-block whitespace-nowrap">
              {weddingConfig.bride.shortName}
            </span>
          </h1>

          <p className="mt-4 flex flex-col items-center justify-center gap-0.5 font-serif text-base font-medium tracking-wide text-ink-muted sm:flex-row sm:gap-2.5 sm:text-2xl">
            <span>{weddingConfig.groom.fullName}</span>
            <span className="hidden text-gold-champagne sm:inline">&amp;</span>
            <span>{weddingConfig.bride.fullName}</span>
          </p>
        </motion.div>

        {/* Luxury 3-Frame 3D Parallax Composition with Real Couple Photos */}
        <div
          className="relative mt-11 flex w-full max-w-5xl items-center justify-center gap-4 sm:mt-14 lg:gap-8"
          style={{ perspective: '1200px' }}
        >
          {/* Left tilted portrait frame */}
          <motion.div
            initial={{ opacity: 0, x: -36, rotate: -4 }}
            animate={{ opacity: 1, x: 0, rotate: -4 }}
            transition={{ duration: 0.95, delay: 0.2 }}
            style={reducedMotion ? undefined : { x: sideShiftX, y: sideShiftY }}
            className="hidden w-[23%] max-w-[260px] translate-y-8 sm:block"
          >
            <div className="arch-mask relative overflow-hidden border-[3px] border-white bg-white p-1.5 shadow-luxury ring-1 ring-gold-champagne/40">
              <div className="arch-mask aspect-[2/3] overflow-hidden">
                <img
                  src={heroLeft.full}
                  alt={heroLeft.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            <p className="mt-3 text-center font-serif text-sm italic text-ink-muted">
              {heroLeft.title}
            </p>
          </motion.div>

          {/* Center grand arched hero portrait with rose petal shower */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.1 }}
            style={
              reducedMotion
                ? undefined
                : {
                    rotateY: centerRotateY,
                    rotateX: centerRotateX,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative w-full max-w-[330px] sm:w-[44%] sm:max-w-[400px]"
          >
            {/* Outer decorative golden double arch */}
            <div
              className="arch-mask pointer-events-none absolute -inset-3 border border-gold-champagne/55 opacity-80 sm:-inset-4"
              aria-hidden="true"
            />
            <div className="arch-mask relative overflow-hidden border-[4px] border-white bg-white p-2 shadow-luxury ring-1 ring-gold-champagne/55">
              <div className="arch-mask relative aspect-[2/3] overflow-hidden bg-blush-50">
                <img
                  src={heroCenter.full}
                  alt={heroCenter.title}
                  className="h-full w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-rose-plum/28 via-transparent to-transparent" />
              </div>
            </div>

            {/* Subtle floating caption badge */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-gold-champagne/60 bg-white/95 px-5 py-1.5 shadow-card">
              <p className="font-serif text-sm italic font-medium tracking-wide text-rose-plum">
                {heroCenter.title}
              </p>
            </div>
          </motion.div>

          {/* Right tilted portrait frame */}
          <motion.div
            initial={{ opacity: 0, x: 36, rotate: 4 }}
            animate={{ opacity: 1, x: 0, rotate: 4 }}
            transition={{ duration: 0.95, delay: 0.25 }}
            style={reducedMotion ? undefined : { x: rightShiftX, y: sideShiftY }}
            className="hidden w-[23%] max-w-[260px] translate-y-8 sm:block"
          >
            <div className="arch-mask relative overflow-hidden border-[3px] border-white bg-white p-1.5 shadow-luxury ring-1 ring-gold-champagne/40">
              <div className="arch-mask aspect-[2/3] overflow-hidden">
                <img
                  src={heroRight.full}
                  alt={heroRight.title}
                  className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
            <p className="mt-3 text-center font-serif text-sm italic text-ink-muted">
              {heroRight.title}
            </p>
          </motion.div>
        </div>

        {/* Poetic subtitle + scroll down cue */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.45 }}
          className="mt-14 max-w-xl text-center font-serif text-lg italic leading-relaxed text-ink-muted sm:text-xl"
        >
          Two hearts united by love, blessed by elders, and celebrated with joy.
        </motion.p>

        <motion.a
          href="#countdown"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 inline-flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-gold-deep transition-colors hover:text-rose-plum"
        >
          <span>Scroll Down</span>
          <motion.span
            animate={reducedMotion ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold-champagne/55 bg-white/80 shadow-sm"
          >
            <ArrowDown className="h-4 w-4 text-rose-silk" />
          </motion.span>
        </motion.a>
      </div>
    </section>
  );
};
