import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart } from 'lucide-react';
import { getPhotoById } from '../data/photos';
import { ButterflyAccent, GoldDivider } from './Ornaments';

gsap.registerPlugin(ScrollTrigger);

interface StoryChapter {
  photoId: string;
  secondaryPhotoId?: string;
  stepNo: string;
  subtitle: string;
  title: string;
  text: string;
}

const chapters: StoryChapter[] = [
  {
    photoId: 'DSC09848',
    stepNo: '01',
    subtitle: 'Chapter One',
    title: 'First Steps Together',
    text: 'Barefoot along a quiet garden pathway, walking forward side by side with effortless grace and laughter.',
  },
  {
    photoId: 'DSC09860',
    stepNo: '02',
    subtitle: 'Chapter Two',
    title: 'Gentle Gestures',
    text: 'Love lives in unhurried smiles, delicate care, and the warmth of simply being right there for each other.',
  },
  {
    photoId: 'DSC09921',
    secondaryPhotoId: 'DSC09924',
    stepNo: '03',
    subtitle: 'Chapter Three',
    title: 'Golden Traditions',
    text: 'A timeless tribute to tradition — gleaming gold anklets, woven silk borders, and crimson rose petals underfoot.',
  },
  {
    photoId: 'DSC09825',
    stepNo: '04',
    subtitle: 'Chapter Four',
    title: 'Unspoken Promises',
    text: 'Across quiet glances, two hearts spoke a lifelong promise without uttering a single word.',
  },
  {
    photoId: 'DSC09920',
    stepNo: '05',
    subtitle: 'Chapter Five',
    title: 'Quiet Sanctuary',
    text: 'Resting together on heritage stone steps, wrapped in peace and surrounded by scattered crimson petals.',
  },
  {
    photoId: 'DSC09929',
    stepNo: '06',
    subtitle: 'Chapter Six',
    title: 'Carried Into Forever',
    text: 'Now stepping joyfully into the next chapter — wrapped in love, family, and the blessings of elders.',
  },
];

interface OurStorySectionProps {
  reducedMotion: boolean;
}

export const OurStorySection: React.FC<OurStorySectionProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 65%',
              end: 'bottom 78%',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.story-row').forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 82%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-white via-blush-50/55 to-white py-20 sm:py-28"
    >
      <ButterflyAccent
        variant="b"
        size={40}
        className="absolute left-[6%] top-28 hidden lg:block opacity-75"
      />
      <ButterflyAccent
        variant="a"
        size={36}
        className="absolute bottom-24 right-[6%] hidden lg:block opacity-75"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="text-center">
          <p className="inline-flex items-center gap-2 font-sans text-xs font-medium uppercase tracking-[0.28em] text-gold-deep">
            <Heart className="h-3.5 w-3.5 fill-blush-300 text-rose-silk" />
            <span>A Glimpse Of Our Journey</span>
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl font-rose-gradient">
            Our Story
          </h2>
          <GoldDivider className="my-5" />
          <p className="mx-auto max-w-lg font-serif text-lg italic leading-relaxed text-ink-muted">
            Every photograph holds a cherished moment, a gentle smile, and a memory kept forever.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-16 space-y-16 sm:mt-20 sm:space-y-24">
          {/* Center track line */}
          <div
            className="pointer-events-none absolute bottom-0 left-5 top-0 w-px bg-gold-champagne/25 md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />
          <div
            ref={lineRef}
            className="pointer-events-none absolute bottom-0 left-5 top-0 w-0.5 bg-gradient-to-b from-gold-champagne via-rose-silk to-gold-champagne md:left-1/2 md:-translate-x-1/2"
            aria-hidden="true"
          />

          {chapters.map((chapter, idx) => {
            const isEven = idx % 2 === 0;
            const photo = getPhotoById(chapter.photoId);
            const secondary = chapter.secondaryPhotoId
              ? getPhotoById(chapter.secondaryPhotoId)
              : null;

            return (
              <div
                key={chapter.photoId}
                className="story-row relative grid grid-cols-1 items-center gap-8 pl-12 md:grid-cols-2 md:gap-14 md:pl-0"
              >
                {/* Center golden node */}
                <div
                  className="absolute left-5 top-6 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-gold-champagne bg-white font-serif text-sm font-semibold text-rose-plum shadow-sm md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  aria-hidden="true"
                >
                  {chapter.stepNo}
                </div>

                {/* Photo column */}
                <div
                  className={`relative ${
                    isEven ? 'md:order-1 md:pr-10' : 'md:order-2 md:pl-10'
                  }`}
                >
                  <div className={`relative mx-auto max-w-md ${secondary ? 'mb-6 md:mb-0' : ''}`}>
                    <div className="overflow-hidden rounded-[28px] border-[4px] border-white bg-white p-1.5 shadow-luxury ring-1 ring-gold-champagne/40">
                      <div
                        className={`overflow-hidden rounded-[22px] bg-blush-50 ${
                          photo.orientation === 'landscape' ? 'aspect-[3/2]' : 'aspect-[4/5]'
                        }`}
                      >
                        <img
                          src={photo.full}
                          alt={photo.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                        />
                      </div>
                    </div>

                    {/* Nested anklet close-up */}
                    {secondary && (
                      <div className="absolute -bottom-6 -right-4 w-28 overflow-hidden rounded-2xl border-[3px] border-white bg-white p-1 shadow-luxury ring-1 ring-gold-champagne/50 sm:w-36">
                        <div className="aspect-[3/4] overflow-hidden rounded-xl">
                          <img
                            src={secondary.thumb}
                            alt={secondary.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Narrative column */}
                <div
                  className={`${
                    isEven
                      ? 'md:order-2 md:pl-10 md:text-left'
                      : 'md:order-1 md:pr-10 md:text-right'
                  }`}
                >
                  <p className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-gold-deep">
                    {chapter.subtitle}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-rose-plum sm:text-4xl">
                    {chapter.title}
                  </h3>
                  <div
                    className={`my-3.5 h-px w-16 bg-gradient-to-r from-gold-champagne to-blush-300 ${
                      isEven ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  />
                  <p className="font-serif text-lg italic leading-relaxed text-ink-muted sm:text-xl">
                    {chapter.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
