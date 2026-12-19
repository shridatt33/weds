import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Expand } from 'lucide-react';
import { getPhotoById, type WeddingPhoto } from '../data/photos';
import { FloralCornerSprig, GoldDivider } from './Ornaments';
import { Lightbox } from './Lightbox';

/**
 * Curated selection of 8 best distinct couple photographs from `photos/`
 * spanning varied poses, backgrounds, lighting, and both portrait & landscape formats.
 * Arranged so the 1 wide landscape photo + 7 portraits form a balanced 3-row grid on desktop
 * and one large clean photograph per row on mobile.
 */
const CURATED_PHOTO_IDS = [
  'DSC09872', // Joyful twirl under rose petals (portrait)
  'DSC09921', // Wide golden anklet ritual on stone steps (landscape)
  'DSC09839', // Intimate forehead-to-forehead embrace (portrait)
  'DSC09848', // Full-length barefoot garden walk (portrait)
  'DSC09920', // Quiet moment on petal-strewn heritage steps (portrait)
  'DSC09860', // Candid gentle gesture with earring (portrait)
  'DSC09929', // Romantic lift on petal-strewn pathway (portrait)
  'DSC09904', // Timeless black & white heritage portrait (portrait)
];

const curatedPhotos: WeddingPhoto[] = CURATED_PHOTO_IDS.map((id) => getPhotoById(id));

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-white py-20 sm:py-28"
      style={{
        backgroundImage:
          'radial-gradient(ellipse at 80% 10%, rgba(249,220,232,0.38) 0%, transparent 45%), radial-gradient(ellipse at 12% 90%, rgba(243,229,195,0.32) 0%, transparent 45%)',
      }}
    >
      {/* Delicate corner floral sprays */}
      <FloralCornerSprig className="pointer-events-none absolute -left-8 top-6 w-40 opacity-55 sm:w-56" />
      <FloralCornerSprig
        flip
        className="pointer-events-none absolute -right-8 bottom-6 w-40 opacity-55 sm:w-56"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="text-center"
        >
          <p className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
            <Camera className="h-3.5 w-3.5 text-rose-silk" />
            <span>Aashish &amp; Shweta</span>
          </p>
          <h2
            className="font-display font-couple-burgundy mt-3 text-4xl font-bold sm:text-5xl"
            style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
          >
            Photo Gallery
          </h2>
          <GoldDivider className="my-5" />
          <p className="mx-auto max-w-xl font-serif text-lg italic text-ink-muted sm:text-xl">
            Precious Moments, Beautiful Memories
          </p>
        </motion.div>

        {/* Clean Responsive Grid: 1 large photo per row on mobile, balanced 3-row editorial layout on desktop */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {curatedPhotos.map((photo, idx) => {
            const isWide = photo.orientation === 'landscape';
            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.07 }}
                onClick={() => setActiveIndex(idx)}
                className={`group relative w-full overflow-hidden rounded-[26px] border border-gold-champagne/45 bg-white p-2 text-left shadow-luxury transition-all duration-500 hover:-translate-y-1 hover:border-gold-champagne hover:shadow-goldGlow focus:outline-none focus:ring-2 focus:ring-gold-champagne ${
                  isWide ? 'sm:col-span-2' : ''
                }`}
                aria-label={`View ${photo.title}`}
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[19px] bg-blush-50 ${
                    isWide ? 'aspect-[3/2]' : 'aspect-[4/5]'
                  }`}
                >
                  <img
                    src={photo.full}
                    alt={photo.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle hover veil */}
                  <div className="absolute inset-0 bg-gradient-to-t from-rose-plum/68 via-rose-plum/8 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full border border-white/55 bg-white/25 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <Expand className="h-4 w-4" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <p className="font-serif text-xl font-medium leading-snug text-gold-pale">
                      {photo.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 font-serif text-sm italic text-white/90">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      <Lightbox
        photos={curatedPhotos}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onNavigate={(next) => setActiveIndex(next)}
      />
    </section>
  );
};
