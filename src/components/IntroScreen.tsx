import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, CalendarDays } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import {
  ButterflyAccent,
  CornerFiligree,
  FloralCornerSprig,
  GoldDivider,
  LotusMotif,
  MandalaHalo,
} from './Ornaments';

const WeddingScene3D = React.lazy(() =>
  import('./WeddingScene3D').then((m) => ({ default: m.WeddingScene3D }))
);

interface IntroScreenProps {
  onEnter: () => void;
  reducedMotion: boolean;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onEnter, reducedMotion }) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-white"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 44%, #FFFFFF 0%, #FFF7FA 52%, #FCE8F0 100%)',
      }}
      aria-label="Wedding Invitation Opening Screen"
    >
      {/* 3D Floral Blossoms, Floating Petals, Gold Sparkles & Colorful Flying 3D Butterflies */}
      <Suspense fallback={null}>
        <WeddingScene3D mode="intro" reducedMotion={reducedMotion} />
      </Suspense>

      {/* Lush Pink Floral Corner Decorations */}
      <FloralCornerSprig className="absolute -left-8 -top-4 w-44 sm:w-64 lg:w-72 opacity-75 animate-float-slow" />
      <FloralCornerSprig
        flip
        className="absolute -right-8 -top-4 w-44 sm:w-64 lg:w-72 opacity-75 animate-float-reverse"
      />
      <FloralCornerSprig
        className="absolute -bottom-8 -left-8 w-40 sm:w-60 lg:w-64 rotate-180 opacity-60"
        flip
      />
      <FloralCornerSprig className="absolute -bottom-8 -right-8 w-40 sm:w-60 lg:w-64 rotate-180 opacity-60" />

      {/* Subtle Rotating Champagne Gold Mandala Halo */}
      <motion.div
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 110, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute flex items-center justify-center"
      >
        <MandalaHalo className="h-[340px] w-[340px] sm:h-[580px] sm:w-[580px] opacity-75" />
      </motion.div>

      {/* Delicate Golden Corner Filigree Frame */}
      <div className="pointer-events-none absolute inset-3 sm:inset-7">
        <CornerFiligree position="tl" className="absolute left-0 top-0 h-14 w-14 sm:h-20 sm:w-20" />
        <CornerFiligree position="tr" className="absolute right-0 top-0 h-14 w-14 sm:h-20 sm:w-20" />
        <CornerFiligree
          position="bl"
          className="absolute bottom-0 left-0 h-14 w-14 sm:h-20 sm:w-20"
        />
        <CornerFiligree
          position="br"
          className="absolute bottom-0 right-0 h-14 w-14 sm:h-20 sm:w-20"
        />
      </div>

      {/* Colorful Layered Flying Butterflies around the perimeter (never blocking center text!) */}
      <ButterflyAccent
        palette="pink"
        variant="a"
        size={56}
        withSparkles
        glideClass="bf-glide-l"
        flapDuration="0.3s"
        className="absolute left-[4%] top-[16%] z-20 sm:left-[9%] sm:top-[20%] opacity-95"
      />
      <ButterflyAccent
        palette="lavender"
        variant="b"
        size={50}
        withSparkles
        glideClass="bf-glide-r"
        flapDuration="0.34s"
        className="absolute right-[5%] top-[14%] z-20 sm:right-[10%] sm:top-[22%] opacity-95"
      />
      <ButterflyAccent
        palette="blue"
        variant="a"
        size={44}
        withSparkles
        glideClass="bf-glide-r"
        flapDuration="0.36s"
        className="absolute bottom-[16%] right-[7%] z-20 hidden sm:block sm:right-[12%] sm:bottom-[20%] opacity-95"
      />
      <ButterflyAccent
        palette="peach"
        variant="b"
        size={48}
        withSparkles
        glideClass="bf-glide-l"
        flapDuration="0.31s"
        className="absolute bottom-[15%] left-[6%] z-20 sm:left-[11%] sm:bottom-[21%] opacity-95"
      />
      <ButterflyAccent
        palette="purple"
        variant="a"
        size={42}
        withSparkles
        glideClass="bf-glide-top"
        flapDuration="0.35s"
        className="absolute left-[44%] top-[6%] z-20 hidden md:block opacity-90"
      />
      <ButterflyAccent
        palette="pink"
        variant="b"
        size={36}
        withSparkles
        glideClass="bf-glide-r"
        flapDuration="0.29s"
        className="absolute right-[6%] bottom-[13%] z-20 sm:hidden opacity-90"
      />

      {/* Central Luxury Invitation Welcome Panel */}
      <div className="relative z-10 mx-4 flex w-full max-w-2xl flex-col items-center rounded-[36px] border border-gold-champagne/40 bg-white/82 px-6 py-11 text-center shadow-luxury backdrop-blur-md sm:px-14 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
        >
          <LotusMotif size={72} className="mx-auto mb-2.5 drop-shadow-sm" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.22 }}
          className="font-sans text-[11px] font-semibold uppercase tracking-[0.36em] text-gold-deep sm:text-xs"
        >
          {weddingConfig.occasionTitle}
        </motion.p>

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.32 }}
          className="my-4 w-full"
        >
          <GoldDivider />
        </motion.div>

        {/* COMMANDING, BOLD, LUXURY COUPLE NAMES HIGHLIGHT */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="my-2 flex flex-col items-center"
        >
          <h1 className="flex flex-col items-center justify-center leading-[1.06] sm:flex-row sm:flex-wrap sm:gap-x-5">
            <span
              className="font-display font-couple-burgundy text-[3.3rem] font-extrabold tracking-tight sm:text-7xl md:text-[5rem]"
              style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
            >
              {weddingConfig.groom.shortName}
            </span>
            <span
              className="my-1.5 inline-flex items-center gap-2.5 sm:my-0 sm:self-center"
              aria-hidden="true"
            >
              <span className="h-px w-5 bg-gradient-to-r from-transparent to-gold-champagne/80 sm:hidden" />
              <span
                className="font-gold-ampersand text-2xl italic font-semibold tracking-wider sm:text-4xl md:text-[2.6rem] lowercase"
                style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
              >
                weds
              </span>
              <span className="h-px w-5 bg-gradient-to-l from-transparent to-gold-champagne/80 sm:hidden" />
            </span>
            <span
              className="font-display font-couple-burgundy text-[3.3rem] font-extrabold tracking-tight sm:text-7xl md:text-[5rem]"
              style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
            >
              {weddingConfig.bride.shortName}
            </span>
          </h1>
          <span className="sr-only">
            {weddingConfig.groom.shortName} weds {weddingConfig.bride.shortName}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.62 }}
          className="mt-4 flex flex-col items-center justify-center gap-0.5 font-serif text-base font-medium tracking-wide text-ink-muted sm:flex-row sm:gap-2 sm:text-xl"
        >
          <span>{weddingConfig.groom.fullName}</span>
          <span className="hidden text-gold-champagne sm:inline">•</span>
          <span>{weddingConfig.bride.fullName}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.74 }}
          className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-gold-champagne/45 bg-blush-50/90 px-4 py-1.5 font-sans text-xs font-medium tracking-wider text-rose-plum"
        >
          <CalendarDays className="h-3.5 w-3.5 text-gold-antique" />
          <span>{weddingConfig.dateDisplay}</span>
          <span className="text-gold-champagne">•</span>
          <span>{weddingConfig.timeDisplay}</span>
        </motion.div>

        {/* ELEGANT "TAP TO OPEN" BUTTON WITH GOLDEN GLOW & GENTLE PULSE */}
        <motion.button
          type="button"
          onClick={onEnter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.88 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          className="silk-shimmer animate-tap-pulse group relative mt-9 inline-flex min-h-[54px] items-center justify-center gap-3 rounded-full border border-gold-pale/90 bg-gradient-to-r from-[#8A1C4B] via-[#C14275] to-[#DE6A96] px-10 py-3.5 text-white transition-all focus:outline-none focus:ring-2 focus:ring-gold-champagne focus:ring-offset-2 sm:px-12 sm:py-4"
        >
          <Sparkles className="h-4 w-4 text-gold-pale transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-sans text-sm font-semibold uppercase tracking-[0.28em]">
            TAP TO OPEN
          </span>
        </motion.button>
      </div>
    </motion.section>
  );
};
