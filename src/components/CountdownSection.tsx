import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CalendarDays,
  CalendarPlus,
  Clock,
  Sparkles,
  CalendarHeart,
} from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import {
  ButterflyAccent,
  CornerFiligree,
  FloralCornerSprig,
  GoldDivider,
} from './Ornaments';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

/**
 * Computes exact remaining time until 30 December 2026, 6:31 PM in Asia/Kolkata (IST, UTC+05:30).
 */
function calculateTimeLeft(): TimeLeft {
  const targetMs = Date.parse('2026-12-30T18:31:00+05:30');
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

const pad = (n: number) => String(n).padStart(2, '0');

const CALENDAR_EVENT = {
  title: "Aashish & Shweta's Wedding",
  location:
    'Sailila Garden Mangal Karyalay, Narayan Gaon Road, Alephata, Tal. Junnar, Dist. Pune',
  description:
    'Shubh Vivah Sohala of Aashish & Shweta. We look forward to celebrating with you!',
  // Wednesday, 30 December 2026, 6:31 PM - 9:31 PM IST (UTC+05:30)
  startUtc: '20261230T130100Z',
  endUtc: '20261230T160100Z',
};

const GOOGLE_CALENDAR_URL =
  'https://calendar.google.com/calendar/render?' +
  new URLSearchParams({
    action: 'TEMPLATE',
    text: CALENDAR_EVENT.title,
    dates: `${CALENDAR_EVENT.startUtc}/${CALENDAR_EVENT.endUtc}`,
    details: CALENDAR_EVENT.description,
    location: CALENDAR_EVENT.location,
    ctz: 'Asia/Kolkata',
  }).toString();

/** Paints the luxury blush-pink & champagne-gold scratchable foil layer onto canvas */
function paintFoilSurface(canvas: HTMLCanvasElement, cssWidth: number, cssHeight: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.max(1, Math.round(cssWidth * dpr));
  canvas.height = Math.max(1, Math.round(cssHeight * dpr));
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.globalCompositeOperation = 'source-over';

  // Rich blush-pink and champagne-gold foil gradient
  const grad = ctx.createLinearGradient(0, 0, cssWidth, cssHeight);
  grad.addColorStop(0, '#F6CEDD');
  grad.addColorStop(0.24, '#F1DFB6');
  grad.addColorStop(0.48, '#EAC0D1');
  grad.addColorStop(0.74, '#D9B66D');
  grad.addColorStop(1, '#EBB6CA');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, cssWidth, cssHeight);

  // Diagonal metallic silk sheen streaks
  ctx.save();
  for (let i = -cssHeight; i < cssWidth + cssHeight; i += 44) {
    const sheen = ctx.createLinearGradient(i, 0, i + 26, cssHeight);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.22)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 22, 0);
    ctx.lineTo(i - cssHeight * 0.45 + 22, cssHeight);
    ctx.lineTo(i - cssHeight * 0.45, cssHeight);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Subtle foil speckle texture & golden sparkle dots
  for (let i = 0; i < 65; i++) {
    const sx = ((i * 97.3) % 100) * 0.01 * cssWidth;
    const sy = ((i * 53.7 + 19) % 100) * 0.01 * cssHeight;
    const r = (i % 3) * 0.8 + 0.8;
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(255, 253, 246, 0.72)' : 'rgba(181, 141, 68, 0.36)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Delicate inner champagne-gold dotted frame
  ctx.strokeStyle = 'rgba(160, 118, 45, 0.58)';
  ctx.lineWidth = 1.4;
  ctx.setLineDash([5, 5]);
  const inset = 14;
  ctx.strokeRect(inset, inset, cssWidth - inset * 2, cssHeight - inset * 2);
  ctx.setLineDash([]);

  // Corner floral diamond accents
  const corners = [
    [inset, inset],
    [cssWidth - inset, inset],
    [inset, cssHeight - inset],
    [cssWidth - inset, cssHeight - inset],
  ];
  corners.forEach(([cx, cy]) => {
    ctx.fillStyle = '#B58D44';
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFF7FA';
    ctx.beginPath();
    ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
    ctx.fill();
  });

  // 4-point star sparkles above text
  const drawStar = (x: number, y: number, outer: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let p = 0; p < 8; p++) {
      const ang = (p * Math.PI) / 4;
      const rad = p % 2 === 0 ? outer : outer * 0.35;
      const px = x + Math.cos(ang) * rad;
      const py = y + Math.sin(ang) * rad;
      if (p === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  };
  drawStar(cssWidth * 0.5, cssHeight * 0.25, 11, 'rgba(255, 250, 235, 0.92)');
  drawStar(cssWidth * 0.24, cssHeight * 0.34, 6, 'rgba(181, 141, 68, 0.65)');
  drawStar(cssWidth * 0.77, cssHeight * 0.31, 7, 'rgba(255, 250, 235, 0.85)');
  drawStar(cssWidth * 0.73, cssHeight * 0.72, 6, 'rgba(181, 141, 68, 0.6)');
  drawStar(cssWidth * 0.28, cssHeight * 0.73, 5, 'rgba(255, 250, 235, 0.8)');

  // Centered instruction text
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#6B1C40';
  ctx.font = `700 ${Math.max(17, Math.min(24, cssWidth * 0.05))}px "Playfair Display", Georgia, serif`;
  ctx.fillText('Scratch Here To Reveal', cssWidth / 2, cssHeight * 0.48);
  ctx.fillText('Our Wedding Date', cssWidth / 2, cssHeight * 0.6);

  ctx.fillStyle = 'rgba(107, 28, 64, 0.78)';
  ctx.font = `500 ${Math.max(11, Math.min(12.5, cssWidth * 0.028))}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText('USE YOUR FINGER OR MOUSE', cssWidth / 2, cssHeight * 0.75);
}

/** Deterministic celebration petals for the reveal burst */
const CELEBRATION_PETALS = Array.from({ length: 24 }).map((_, i) => ({
  id: i,
  xStart: 50 + ((i % 7) - 3) * 8,
  xDrift: ((i % 2 === 0 ? 1 : -1) * (25 + (i * 19) % 140)),
  yEnd: 260 + (i * 23) % 180,
  rotate: (i % 2 === 0 ? 1 : -1) * (180 + (i * 41) % 360),
  delay: (i % 6) * 0.09,
  duration: 2.6 + (i % 5) * 0.4,
  size: 10 + (i % 4) * 4,
  color: ['#F48EB7', '#C9B1F7', '#FFBA99', '#97D0F7', '#E6C67C', '#D46E96'][i % 6],
}));

export const CountdownSection: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const startPointRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);
  const lastCheckRef = useRef(0);
  const canvasWidthRef = useRef(0);
  const revealTimersRef = useRef<number[]>([]);

  const clearRevealTimers = useCallback(() => {
    revealTimersRef.current.forEach((id) => window.clearTimeout(id));
    revealTimersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearRevealTimers();
  }, [clearRevealTimers]);

  const [percent, setPercent] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showCountdown, setShowCountdown] = useState(false);
  const [burstActive, setBurstActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft());

  // Initialize & safely resize canvas foil layer before reveal
  useEffect(() => {
    if (revealed) return;
    const card = cardRef.current;
    const canvas = canvasRef.current;
    if (!card || !canvas) return;

    const initPaint = (force = false) => {
      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      if (!force && Math.abs(rect.width - canvasWidthRef.current) < 6) return;
      canvasWidthRef.current = rect.width;
      paintFoilSurface(canvas, rect.width, rect.height);
    };

    initPaint(true);

    const observer = new ResizeObserver(() => {
      if (!isDrawingRef.current && percent === 0) {
        initPaint(false);
      }
    });
    observer.observe(card);

    return () => {
      observer.disconnect();
    };
  }, [revealed, percent]);

  // Run countdown ticker only when countdown is active (revealed)
  useEffect(() => {
    if (!showCountdown) return;
    const tick = () => setTimeLeft(calculateTimeLeft());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [showCountdown]);

  // Trigger reveal celebration & transition into countdown
  const triggerReveal = useCallback(() => {
    clearRevealTimers();
    setPercent(100);
    setRevealed(true);
    setBurstActive(true);

    const countdownTimer = window.setTimeout(() => {
      setShowCountdown(true);
    }, 950);

    const burstTimer = window.setTimeout(() => {
      setBurstActive(false);
    }, 4200);

    revealTimersRef.current = [countdownTimer, burstTimer];
  }, [clearRevealTimers]);

  // Measure actual scratched alpha percentage
  const checkScratchProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    if (width === 0 || height === 0) return;

    const imgData = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    const stride = 20; // fast sampling across RGBA pixels
    for (let i = 3; i < imgData.length; i += 4 * stride) {
      total++;
      if (imgData[i] < 128) cleared++;
    }

    const ratio = total > 0 ? cleared / total : 0;
    const pct = Math.min(100, Math.round(ratio * 100));
    setPercent(pct);

    if (ratio >= 0.22) {
      triggerReveal();
    }
  }, [revealed, triggerReveal]);

  // Attach native pointer + touch-scroll-prevention listeners with clean teardown
  useEffect(() => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const getCoords = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    };

    const eraseAt = (x: number, y: number) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      const brushSize = canvas.getBoundingClientRect().width < 420 ? 110 : 136;
      ctx.lineWidth = brushSize;

      if (lastPointRef.current) {
        ctx.beginPath();
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      lastPointRef.current = { x, y };
    };

    const onPointerDown = (e: PointerEvent) => {
      e.preventDefault();
      isDrawingRef.current = true;
      lastPointRef.current = null;
      didDragRef.current = false;
      canvas.setPointerCapture?.(e.pointerId);
      const { x, y } = getCoords(e.clientX, e.clientY);
      startPointRef.current = { x, y };
      eraseAt(x, y);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDrawingRef.current) return;
      e.preventDefault();
      const { x, y } = getCoords(e.clientX, e.clientY);
      if (startPointRef.current) {
        const dist = Math.hypot(x - startPointRef.current.x, y - startPointRef.current.y);
        if (dist > 12) didDragRef.current = true;
      }
      eraseAt(x, y);

      const now = performance.now();
      if (now - lastCheckRef.current > 90) {
        lastCheckRef.current = now;
        checkScratchProgress();
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDrawingRef.current) return;
      isDrawingRef.current = false;
      const wasTap = !didDragRef.current;
      lastPointRef.current = null;
      startPointRef.current = null;
      if (canvas.hasPointerCapture?.(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      if (wasTap) {
        triggerReveal();
        return;
      }
      checkScratchProgress();
    };

    const onTouchStart = (e: TouchEvent) => {
      e.preventDefault();
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerUp);
    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });

    return () => {
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
    };
  }, [revealed, checkScratchProgress, triggerReveal]);

  const units = useMemo(
    () => [
      { key: 'days', value: pad(timeLeft.days), label: 'Days' },
      { key: 'hours', value: pad(timeLeft.hours), label: 'Hours' },
      { key: 'minutes', value: pad(timeLeft.minutes), label: 'Minutes' },
      { key: 'seconds', value: pad(timeLeft.seconds), label: 'Seconds' },
    ],
    [timeLeft]
  );

  return (
    <section
      id="countdown"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF9FB] via-white to-blush-50/70 py-20 sm:py-28"
    >
      {/* Delicate floral corner accents */}
      <FloralCornerSprig className="pointer-events-none absolute -left-8 top-6 w-40 opacity-50 sm:w-56" />
      <FloralCornerSprig
        flip
        className="pointer-events-none absolute -right-8 bottom-6 w-40 opacity-50 sm:w-56"
      />

      {/* Colorful butterflies framing the scratch card */}
      <ButterflyAccent
        palette="lavender"
        variant="a"
        size={44}
        withSparkles
        className="absolute left-[5%] top-[24%] hidden md:block opacity-90"
      />
      <ButterflyAccent
        palette="peach"
        variant="b"
        size={42}
        withSparkles
        className="absolute right-[6%] top-[28%] hidden md:block opacity-90"
      />
      <ButterflyAccent
        palette="blue"
        variant="a"
        size={38}
        withSparkles
        className="absolute bottom-[22%] left-[8%] hidden lg:block opacity-85"
      />

      {/* Celebratory petal & sparkle shower when revealed */}
      <AnimatePresence>
        {burstActive && (
          <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
            {CELEBRATION_PETALS.map((p) => (
              <motion.span
                key={p.id}
                initial={{
                  top: '28%',
                  left: `${p.xStart}%`,
                  opacity: 0,
                  scale: 0.4,
                  rotate: 0,
                }}
                animate={{
                  top: `calc(28% + ${p.yEnd}px)`,
                  left: `calc(${p.xStart}% + ${p.xDrift}px)`,
                  opacity: [0, 1, 1, 0],
                  scale: [0.4, 1.1, 1, 0.8],
                  rotate: p.rotate,
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: p.duration, delay: p.delay, ease: 'easeOut' }}
                className="absolute rounded-full"
                style={{
                  width: p.size,
                  height: p.size * 0.68,
                  background: p.color,
                  borderRadius: '60% 40% 60% 40%',
                  boxShadow: '0 2px 8px rgba(181,141,68,0.25)',
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-8">
        {/* Heading & Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
        >
          <p className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
            <Sparkles className="h-3.5 w-3.5 text-rose-silk" />
            <span>Interactive Save The Date</span>
          </p>
          <h2
            className="font-display font-couple-burgundy mt-3 text-3xl font-bold uppercase tracking-[0.06em] sm:text-5xl"
            style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
          >
            A Special Date Awaits You
          </h2>
          <GoldDivider className="my-5" />
          <p className="mx-auto max-w-lg font-serif text-lg italic text-ink-muted sm:text-xl">
            Something beautiful is waiting to be revealed...
          </p>
        </motion.div>

        {/* Premium Scratch Card Container */}
        <div className="relative mx-auto mt-10 max-w-xl">
          {/* Outer soft golden glow when revealed */}
          <motion.div
            animate={
              revealed
                ? { opacity: [0.4, 0.85, 0.55], scale: [0.98, 1.03, 1] }
                : { opacity: 0.25, scale: 1 }
            }
            transition={{ duration: 1.4, ease: 'easeOut' }}
            className="pointer-events-none absolute -inset-4 rounded-[40px] bg-gradient-to-r from-blush-200 via-gold-pale to-blush-200 blur-2xl"
            aria-hidden="true"
          />

          <div
            ref={cardRef}
            className="gold-border-frame relative min-h-[290px] overflow-hidden rounded-[30px] sm:min-h-[320px]"
          >
            {/* Corner ornaments on revealed card */}
            <CornerFiligree position="tl" className="absolute left-2.5 top-2.5 h-12 w-12 opacity-80" />
            <CornerFiligree position="tr" className="absolute right-2.5 top-2.5 h-12 w-12 opacity-80" />
            <CornerFiligree position="bl" className="absolute bottom-2.5 left-2.5 h-12 w-12 opacity-80" />
            <CornerFiligree position="br" className="absolute bottom-2.5 right-2.5 h-12 w-12 opacity-80" />

            {/* Hidden Reveal Content Underneath Canvas */}
            <div
              className="relative flex min-h-[290px] flex-col items-center justify-center px-6 py-10 text-center sm:min-h-[320px] sm:px-10"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 50% 45%, #FFFFFF 0%, #FFF7FA 55%, #FDECF3 100%)',
              }}
            >
              {/* Soft celebratory butterflies inside revealed card */}
              {revealed && (
                <>
                  <ButterflyAccent
                    palette="pink"
                    variant="a"
                    size={30}
                    withSparkles
                    className="absolute left-5 top-12 opacity-90"
                  />
                  <ButterflyAccent
                    palette="purple"
                    variant="b"
                    size={28}
                    withSparkles
                    className="absolute bottom-10 right-5 opacity-90"
                  />
                </>
              )}

              <motion.p
                animate={revealed ? { scale: [0.92, 1.04, 1], opacity: 1 } : { opacity: 1 }}
                transition={{ duration: 0.7 }}
                className="font-sans text-[11px] font-semibold uppercase tracking-[0.3em] text-gold-deep sm:text-xs"
              >
                We Are Getting Married!
              </motion.p>

              <p
                className="font-display font-couple-burgundy mt-3 text-2xl font-extrabold uppercase tracking-[0.06em] sm:text-3xl"
                style={{ fontFamily: '"Playfair Display", "Cormorant Garamond", Georgia, serif' }}
              >
                {weddingConfig.groom.shortName}{' '}
                <span className="font-gold-ampersand px-1 text-[0.75em] tracking-[0.12em]">
                  WEDS
                </span>{' '}
                {weddingConfig.bride.shortName}
              </p>

              <span className="my-4 h-px w-20 bg-gradient-to-r from-transparent via-gold-champagne to-transparent" />

              <div className="flex flex-col items-center gap-2">
                <p className="inline-flex items-center gap-2 font-serif text-2xl font-semibold text-rose-plum sm:text-3xl">
                  <CalendarDays className="h-5 w-5 text-gold-antique" />
                  <span>{weddingConfig.dateDisplay}</span>
                </p>
                <p className="inline-flex items-center gap-1.5 rounded-full border border-gold-champagne/45 bg-white/90 px-4 py-1 font-sans text-sm font-semibold tracking-wider text-ink shadow-sm">
                  <Clock className="h-4 w-4 text-rose-silk" />
                  <span>{weddingConfig.timeDisplay}</span>
                </p>
              </div>
            </div>

            {/* Real Interactive HTML5 Canvas Foil Overlay */}
            <AnimatePresence>
              {!revealed && (
                <motion.canvas
                  ref={canvasRef}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  style={{ touchAction: 'none' }}
                  className="absolute inset-0 z-20 h-full w-full cursor-crosshair select-none rounded-[29px]"
                  aria-label="Scratch card surface. Scratch with finger or mouse to reveal the wedding date."
                />
              )}
            </AnimatePresence>
          </div>

          {/* Scratch progress cue / replay control */}
          <div className="mt-4 flex flex-col items-center gap-2">
            {!revealed ? (
              <>
                <div className="h-1.5 w-48 overflow-hidden rounded-full bg-blush-100">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-rose-silk via-gold-champagne to-rose-plum transition-all duration-150"
                    style={{ width: `${Math.min(100, Math.round((percent / 22) * 100))}%` }}
                  />
                </div>
                <p className="font-sans text-xs font-medium tracking-wider text-ink-soft">
                  {percent > 0
                    ? `Keep scratching... ${Math.min(100, Math.round((percent / 22) * 100))}% revealed`
                    : 'Scratch or tap the golden card to unlock our countdown'}
                </p>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex justify-center pt-2"
              >
                <a
                  href={GOOGLE_CALENDAR_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="silk-shimmer inline-flex items-center gap-2 rounded-full border border-gold-pale/85 bg-gradient-to-r from-[#8A1C4B] via-[#C14275] to-[#D96894] px-7 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-white shadow-luxury transition hover:shadow-goldGlow"
                >
                  <CalendarPlus className="h-4 w-4 text-gold-pale" />
                  <span>Add to Calendar</span>
                </a>
              </motion.div>
            )}
          </div>
        </div>

        {/* Live Countdown — ONLY appears after scratch card is revealed */}
        <AnimatePresence>
          {showCountdown && (
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mt-11"
            >
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-gold-deep">
                Counting Down To Our Forever
              </p>

              {timeLeft.passed ? (
                <div className="gold-border-frame mx-auto mt-6 max-w-xl rounded-3xl p-8 sm:p-10">
                  <CalendarHeart className="mx-auto h-10 w-10 text-rose-silk" />
                  <p className="mt-3 font-serif text-3xl font-semibold text-rose-plum">
                    Happily Celebrated!
                  </p>
                  <p className="mt-2 font-serif text-lg italic text-ink-muted">
                    Thank you for blessing {weddingConfig.groom.shortName} &amp;{' '}
                    {weddingConfig.bride.shortName} with your love and presence.
                  </p>
                </div>
              ) : (
                <div className="mx-auto mt-7 w-full max-w-2xl overflow-hidden rounded-full border border-gold-champagne/35 bg-gradient-to-r from-white/85 via-blush-50/90 to-white/85 px-2 py-5 shadow-sm backdrop-blur-sm sm:px-8 sm:py-7">
                  <div className="grid grid-cols-4 items-center divide-x divide-gold-champagne/45">
                    {units.map((u, idx) => (
                      <motion.div
                        key={u.key}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: idx * 0.08 }}
                        className="flex min-w-0 flex-col items-center justify-center px-1 sm:px-3"
                      >
                        <div className="relative flex h-10 items-center justify-center overflow-hidden sm:h-14">
                          <AnimatePresence mode="popLayout">
                            <motion.span
                              key={u.value}
                              initial={{ y: 14, opacity: 0 }}
                              animate={{ y: 0, opacity: 1 }}
                              exit={{ y: -14, opacity: 0 }}
                              transition={{ duration: 0.28, ease: 'easeOut' }}
                              className="font-display font-couple-burgundy block text-[clamp(1.55rem,5.5vw,3.4rem)] font-bold tabular-nums leading-none"
                              style={{
                                fontFamily:
                                  '"Playfair Display", "Cormorant Garamond", Georgia, serif',
                              }}
                            >
                              {u.value}
                            </motion.span>
                          </AnimatePresence>
                        </div>
                        <span className="mt-1.5 whitespace-nowrap font-sans text-[9px] font-semibold uppercase tracking-[0.12em] text-gold-deep sm:mt-2 sm:text-[11px] sm:tracking-[0.24em]">
                          {u.label}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
