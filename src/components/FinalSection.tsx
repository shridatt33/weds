import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Instagram } from 'lucide-react';
import { getPhotoById } from '../data/photos';
import { weddingConfig } from '../data/weddingConfig';
import {
  ButterflyAccent,
  FloralCornerSprig,
  GoldDivider,
  LotusMotif,
  MandalaHalo,
} from './Ornaments';

interface FinalSectionProps {
  onReplayIntro: () => void;
}

export const FinalSection: React.FC<FinalSectionProps> = ({ onReplayIntro }) => {
  const monoPhoto = getPhotoById('DSC09904');
  const closePhoto = getPhotoById('DSC09853');

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-white via-[#FFF5F9] to-[#FCEAF2] pb-24 pt-24 text-center sm:pb-20 sm:pt-32">
      {/* Decorative Mandala Halo */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-45">
        <MandalaHalo className="h-[460px] w-[460px] sm:h-[680px] sm:w-[680px]" />
      </div>

      {/* Floral corner sprays */}
      <FloralCornerSprig className="pointer-events-none absolute -bottom-6 -left-6 w-48 opacity-75 sm:w-72" />
      <FloralCornerSprig
        flip
        className="pointer-events-none absolute -bottom-6 -right-6 w-48 opacity-75 sm:w-72"
      />

      {/* Animated fluttering butterflies */}
      <ButterflyAccent
        variant="a"
        size={48}
        className="absolute left-[10%] top-[22%] hidden sm:block opacity-90"
      />
      <ButterflyAccent
        variant="b"
        size={42}
        className="absolute right-[12%] top-[26%] hidden sm:block opacity-90"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8">
        {/* Dual poetic closing portraits */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85 }}
          className="mb-12 flex items-center justify-center gap-4 sm:gap-8"
        >
          <div className="w-[46%] max-w-[240px] -rotate-3 overflow-hidden rounded-[26px] border-[4px] border-white bg-white p-1.5 shadow-luxury ring-1 ring-gold-champagne/45">
            <div className="aspect-[2/3] overflow-hidden rounded-[20px]">
              <img
                src={monoPhoto.full}
                alt={monoPhoto.title}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="w-[46%] max-w-[240px] translate-y-4 rotate-3 overflow-hidden rounded-[26px] border-[4px] border-white bg-white p-1.5 shadow-luxury ring-1 ring-gold-champagne/45">
            <div className="aspect-[2/3] overflow-hidden rounded-[20px]">
              <img
                src={closePhoto.full}
                alt={closePhoto.title}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        <LotusMotif size={72} className="mx-auto mb-3" />

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-script text-5xl sm:text-6xl font-rose-gradient py-1"
        >
          With Love &amp; Gratitude
        </motion.h2>

        <GoldDivider className="my-5" />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mx-auto max-w-2xl font-serif text-lg italic leading-relaxed text-ink sm:text-xl"
        >
          &ldquo;May this sacred union always blossom with love, trust, and endless happiness.
          Your gracious presence and heartfelt blessings are the greatest gifts we could ever ask
          for.&rdquo;
        </motion.p>

        <p className="mt-7 flex flex-wrap items-center justify-center gap-3 font-serif text-2xl font-semibold text-rose-plum sm:text-3xl">
          <span>{weddingConfig.groom.shortName}</span>
          <Heart className="h-5 w-5 fill-blush-400 text-rose-silk" />
          <span>{weddingConfig.bride.shortName}</span>
        </p>

        <p className="mt-2 font-sans text-xs font-medium uppercase tracking-[0.26em] text-gold-deep">
          {weddingConfig.dateDisplay} &nbsp;•&nbsp; {weddingConfig.timeDisplay}
        </p>

        {/* Centered action control */}
        <div className="mt-10 flex items-center justify-center">
          <button
            type="button"
            onClick={onReplayIntro}
            className="silk-shimmer inline-flex items-center gap-2 rounded-full border border-gold-champagne/70 bg-white/92 px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-rose-plum shadow-sm transition hover:shadow-goldGlow"
          >
            <Sparkles className="h-4 w-4 text-gold-antique" />
            <span>Replay Welcome</span>
          </button>
        </div>

        <p className="relative z-20 mt-14 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-ink-soft">
          {weddingConfig.occasionTitle} &nbsp;•&nbsp; {weddingConfig.hostsLine}
        </p>

        {/* Subtle Designer Credit */}
        <div className="relative z-20 mt-4 flex justify-center">
          <a
            href="https://www.instagram.com/dattu_kamble._/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-gold-champagne/30 bg-white/75 px-3.5 py-1 font-sans text-[11px] font-medium tracking-wider text-ink-muted backdrop-blur-sm transition hover:border-rose-silk/60 hover:text-rose-plum"
          >
            <Instagram className="h-3.5 w-3.5 text-gold-antique" />
            <span>Designed by @dattu_kamble._</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
