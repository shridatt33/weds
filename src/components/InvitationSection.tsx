import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MapPin, Users } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import {
  ButterflyAccent,
  CornerFiligree,
  FloralCornerSprig,
  GoldDivider,
  LotusMotif,
} from './Ornaments';

export const InvitationSection: React.FC = () => {
  const { groom, bride } = weddingConfig;

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 50% 50%, rgba(253, 240, 245, 0.72) 0%, rgba(255,255,255,1) 70%)',
      }}
    >
      <FloralCornerSprig className="pointer-events-none absolute -left-8 bottom-8 w-44 opacity-50 sm:w-64" />
      <FloralCornerSprig
        flip
        className="pointer-events-none absolute -right-8 top-8 w-44 opacity-50 sm:w-64"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8">
        {/* Royal Invitation Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="gold-border-frame relative overflow-hidden rounded-[32px] px-7 py-14 text-center sm:px-14 sm:py-20"
        >
          <ButterflyAccent
            variant="a"
            size={36}
            className="absolute right-6 top-16 hidden sm:block opacity-75"
          />

          {/* Ornate inner golden corners */}
          <CornerFiligree position="tl" className="absolute left-3 top-3 h-14 w-14 sm:h-20 sm:w-20" />
          <CornerFiligree position="tr" className="absolute right-3 top-3 h-14 w-14 sm:h-20 sm:w-20" />
          <CornerFiligree
            position="bl"
            className="absolute bottom-3 left-3 h-14 w-14 sm:h-20 sm:w-20"
          />
          <CornerFiligree
            position="br"
            className="absolute bottom-3 right-3 h-14 w-14 sm:h-20 sm:w-20"
          />

          <LotusMotif size={72} className="mx-auto mb-3" />

          <p className="font-sans text-xs font-medium uppercase tracking-[0.32em] text-gold-deep">
            {weddingConfig.occasionTitle}
          </p>

          <GoldDivider className="my-5" />

          <h2 className="font-serif text-4xl font-semibold tracking-wide sm:text-5xl font-rose-gradient">
            {weddingConfig.invitationHeading}
          </h2>

          {/* Exact verified invitation message */}
          <div className="mx-auto mt-7 max-w-2xl space-y-4 font-serif text-lg leading-relaxed text-ink sm:text-xl">
            {weddingConfig.invitationParagraphs.map((paragraph, i) => (
              <p key={i} className={i === 1 ? 'italic text-ink-muted' : ''}>
                {paragraph}
              </p>
            ))}
          </div>

          {/* Prominent Couple Names Showcase */}
          <div className="my-10 rounded-3xl border border-gold-champagne/35 bg-gradient-to-b from-blush-50/75 via-white to-blush-50/75 px-6 py-9 sm:px-10">
            <div className="flex flex-col items-center gap-5">
              <div>
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-deep">
                  {groom.roleLabel}
                </p>
                <p className="mt-1.5 font-serif text-3xl font-semibold text-rose-plum sm:text-4xl">
                  {groom.fullName}
                </p>
              </div>

              <div className="flex items-center gap-4 text-rose-silk">
                <span className="h-px w-14 bg-gold-champagne/60" />
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/60 bg-white shadow-sm">
                  <Heart className="h-4 w-4 fill-blush-400 text-rose-silk" />
                </span>
                <span className="h-px w-14 bg-gold-champagne/60" />
              </div>

              <div>
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-gold-deep">
                  {bride.roleLabel}
                </p>
                <p className="mt-1.5 font-serif text-3xl font-semibold text-rose-plum sm:text-4xl">
                  {bride.fullName}
                </p>
              </div>
            </div>
          </div>

          {/* Ceremony Date & Time Summary */}
          <div className="space-y-1.5">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-gold-deep">
              Wedding Ceremony
            </p>
            <p className="font-serif text-2xl font-semibold text-rose-plum sm:text-3xl">
              {weddingConfig.dateDisplay}
            </p>
            <p className="font-sans text-sm font-medium tracking-wider text-ink-muted">
              Auspicious Time: <span className="text-rose-plum">{weddingConfig.timeDisplay}</span>
            </p>
          </div>

          <div className="mt-8 border-t border-gold-champagne/30 pt-6">
            <p className="font-serif text-lg italic text-gold-deep">{weddingConfig.hostsLine}</p>
          </div>
        </motion.div>
      </div>

      {/* Dedicated Two-Column Family Introduction */}
      <div id="families" className="relative z-10 mx-auto mt-20 max-w-6xl px-4 sm:mt-24 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.28em] text-gold-deep">
            <Users className="h-3.5 w-3.5 text-rose-silk" />
            <span>Two Families, One Beautiful Union</span>
          </p>
          <h3 className="mt-3 font-serif text-3xl font-semibold sm:text-5xl font-rose-gradient">
            With Blessings From Both Families
          </h3>
          <GoldDivider className="my-5" />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {[groom, bride].map((side, idx) => (
            <motion.div
              key={side.roleLabel}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.75, delay: idx * 0.12 }}
              className="gold-border-frame relative flex flex-col items-center rounded-[30px] px-7 py-10 text-center sm:px-10 sm:py-12"
            >
              <CornerFiligree
                position={idx === 0 ? 'tl' : 'tr'}
                className={`absolute top-2.5 h-12 w-12 opacity-75 ${
                  idx === 0 ? 'left-2.5' : 'right-2.5'
                }`}
              />
              <CornerFiligree
                position={idx === 0 ? 'br' : 'bl'}
                className={`absolute bottom-2.5 h-12 w-12 opacity-75 ${
                  idx === 0 ? 'right-2.5' : 'left-2.5'
                }`}
              />

              <span className="rounded-full border border-gold-champagne/45 bg-blush-50 px-4 py-1 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
                {side.roleLabel}
              </span>

              <h4 className="mt-4 font-serif text-2xl font-semibold text-rose-plum sm:text-3xl">
                {side.fullName}
              </h4>

              <span className="my-4 h-px w-16 bg-gradient-to-r from-transparent via-gold-champagne to-transparent" />

              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-rose-silk">
                {side.familyHeading}
              </p>

              <div className="mt-3 space-y-2 font-serif text-lg leading-relaxed text-ink">
                {side.familyLines.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>

              <div className="mt-6 inline-flex items-start gap-2 rounded-2xl border border-gold-champagne/30 bg-white/90 px-4 py-2.5 text-left shadow-sm">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-antique" />
                <div>
                  <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                    {side.residenceLabel}
                  </p>
                  <p className="font-serif text-base font-medium text-ink-muted">
                    {side.residence}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
