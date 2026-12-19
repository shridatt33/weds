import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Pause, Play } from 'lucide-react';

interface HeaderProps {
  onReplayIntro: () => void;
  ambientEnabled: boolean;
  onToggleAmbient: () => void;
}

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#countdown', label: 'Countdown' },
  { href: '#invitation', label: 'Invitation' },
  { href: '#families', label: 'Families' },
  { href: '#story', label: 'Our Story' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#details', label: 'Venue' },
];

export const Header: React.FC<HeaderProps> = ({
  onReplayIntro,
  ambientEnabled,
  onToggleAmbient,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`mobile-hide-header hidden md:block fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'border-b border-gold-champagne/25 bg-white/90 py-3 shadow-sm backdrop-blur-md'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-end gap-6 px-4 sm:px-8">
        {/* Desktop Nav Links (no duplicate couple branding) */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 font-sans text-xs font-medium uppercase tracking-[0.18em] text-ink-muted transition-colors hover:text-rose-plum"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-gold-champagne to-rose-silk transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Top-Right Controls: Pause/Play & Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAmbient}
            title={ambientEnabled ? 'Pause floating petals' : 'Play floating petals'}
            aria-label={ambientEnabled ? 'Pause floating petals' : 'Play floating petals'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/45 bg-white/90 text-gold-deep shadow-sm backdrop-blur-sm transition hover:border-rose-silk hover:text-rose-plum"
          >
            {ambientEnabled ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onReplayIntro}
            className="hidden items-center gap-1.5 rounded-full border border-gold-champagne/50 bg-blush-50/90 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-rose-plum shadow-sm transition hover:bg-blush-100 sm:inline-flex"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold-antique" />
            <span>Welcome</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-champagne/45 bg-white/90 text-rose-plum shadow-sm backdrop-blur-sm transition hover:border-rose-silk lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-b border-gold-champagne/25 bg-white/96 backdrop-blur-md lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="mx-auto flex max-w-md flex-col gap-1 px-6 py-4">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-center font-sans text-xs font-medium uppercase tracking-[0.2em] text-ink transition hover:bg-blush-50 hover:text-rose-plum"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onReplayIntro();
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-full border border-gold-champagne/60 bg-blush-50 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-rose-plum"
              >
                <Sparkles className="h-3.5 w-3.5 text-gold-antique" />
                <span>Replay Welcome</span>
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
