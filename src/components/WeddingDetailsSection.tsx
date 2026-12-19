import React from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin, Navigation } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { CornerFiligree, FloralCornerSprig, GoldDivider } from './Ornaments';

export const WeddingDetailsSection: React.FC = () => {
  return (
    <section
      id="details"
      className="relative overflow-hidden bg-gradient-to-b from-white via-blush-50/70 to-white py-20 sm:py-28"
    >
      <FloralCornerSprig className="pointer-events-none absolute -left-8 top-6 w-40 opacity-50 sm:w-56" />
      <FloralCornerSprig
        flip
        className="pointer-events-none absolute -right-8 bottom-6 w-40 opacity-50 sm:w-56"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-gold-deep">
            When &amp; Where
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl font-rose-gradient">
            Wedding Details
          </h2>
          <GoldDivider className="my-5" />
          <p className="font-serif text-lg italic text-ink-muted">
            {weddingConfig.occasionTitle} &nbsp;•&nbsp; We look forward to celebrating with you.
          </p>
        </motion.div>

        {/* Date & Time Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="gold-border-frame flex flex-col items-center rounded-3xl px-8 py-10 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-champagne/60 bg-gradient-to-br from-white to-blush-100 text-rose-plum shadow-sm">
              <CalendarDays className="h-6 w-6" />
            </div>
            <p className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-deep">
              Wedding Date
            </p>
            <span className="my-3.5 h-px w-12 bg-gradient-to-r from-transparent via-gold-champagne to-transparent" />
            <p className="font-serif text-2xl font-semibold text-rose-plum sm:text-3xl">
              {weddingConfig.dateDisplay}
            </p>
            <p className="mt-1.5 font-serif text-base italic text-ink-muted">
              {weddingConfig.occasionTitle}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="gold-border-frame flex flex-col items-center rounded-3xl px-8 py-10 text-center"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-champagne/60 bg-gradient-to-br from-white to-blush-100 text-rose-plum shadow-sm">
              <Clock className="h-6 w-6" />
            </div>
            <p className="mt-5 font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-deep">
              Auspicious Time
            </p>
            <span className="my-3.5 h-px w-12 bg-gradient-to-r from-transparent via-gold-champagne to-transparent" />
            <p className="font-serif text-3xl font-semibold text-rose-plum sm:text-4xl">
              {weddingConfig.timeDisplay}
            </p>
            <p className="mt-1.5 font-serif text-base italic text-ink-muted">
              Please join us with your warm wishes &amp; blessings
            </p>
          </motion.div>
        </div>

        {/* Premium Venue Location Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="gold-border-frame relative mt-8 overflow-hidden rounded-[32px] px-7 py-12 text-center sm:px-14 sm:py-14"
        >
          <CornerFiligree position="tl" className="absolute left-3 top-3 h-14 w-14 opacity-80" />
          <CornerFiligree position="tr" className="absolute right-3 top-3 h-14 w-14 opacity-80" />
          <CornerFiligree position="bl" className="absolute bottom-3 left-3 h-14 w-14 opacity-80" />
          <CornerFiligree
            position="br"
            className="absolute bottom-3 right-3 h-14 w-14 opacity-80"
          />

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-gold-champagne/65 bg-gradient-to-br from-white to-blush-100 text-rose-plum shadow-sm">
            <MapPin className="h-7 w-7" />
          </div>

          <p className="mt-5 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
            Wedding Venue
          </p>

          <h3 className="mt-2 font-serif text-3xl font-semibold text-rose-plum sm:text-4xl">
            {weddingConfig.venue.name}
          </h3>

          <span className="mx-auto my-4 block h-px w-20 bg-gradient-to-r from-transparent via-gold-champagne to-transparent" />

          <div className="space-y-1 font-serif text-lg leading-relaxed text-ink sm:text-xl">
            {weddingConfig.venue.addressLines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>

          {/* Embedded Google Map Preview */}
          <div
            className="relative mx-auto mt-7 border border-gold-champagne/45 bg-blush-50/50 shadow-sm"
            style={{
              width: '100%',
              maxWidth: '42rem',
              height: '220px',
              overflow: 'hidden',
              borderRadius: '16px',
              padding: 0,
            }}
          >
            <iframe
              title="Map showing Sailila Garden Mangal Karyalay, Narayan Gaon Road, Alephata, Tal. Junnar, Dist. Pune"
              src={weddingConfig.venue.embedUrl}
              width="100%"
              height="100%"
              style={{
                width: '100%',
                height: '100%',
                border: 0,
                display: 'block',
              }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href={weddingConfig.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="silk-shimmer inline-flex items-center gap-2.5 rounded-full border border-gold-champagne/80 bg-gradient-to-r from-rose-plum via-rose-deep to-rose-silk px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-white shadow-luxury transition hover:shadow-goldGlow sm:text-sm"
            >
              <Navigation className="h-4 w-4 text-gold-pale" />
              <span>Get Directions</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
