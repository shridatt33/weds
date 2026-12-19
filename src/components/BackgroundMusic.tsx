import React, { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music2, VolumeX } from 'lucide-react';

export interface BackgroundMusicHandle {
  /** Must be called directly from a user gesture (e.g. "TAP TO OPEN" click) for iOS/Android autoplay compliance */
  playFromGesture: () => void;
}

interface BackgroundMusicProps {
  visible: boolean;
  reducedMotion: boolean;
}

const TARGET_VOLUME = 0.72;
const FADE_DURATION_MS = 2200;
const FADE_STEP_MS = 60;

export const BackgroundMusic = React.forwardRef<BackgroundMusicHandle, BackgroundMusicProps>(
  ({ visible, reducedMotion }, ref) => {
    const audioRef = useRef<HTMLAudioElement>(null);
    const fadeTimerRef = useRef<number | null>(null);
    const hasStartedOnceRef = useRef(false);
    const userPausedRef = useRef(false);
    const [isPlaying, setIsPlaying] = useState(false);

    const clearFade = () => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };

    // Keep React state strictly synced with the native <audio> element
    useEffect(() => {
      const audio = audioRef.current;
      if (!audio) return;

      const onPlay = () => setIsPlaying(true);
      const onPause = () => setIsPlaying(false);
      const onEnded = () => {
        // Loop attribute handles seamless restart; guard if browser ever stops at end
        if (audio.loop && !userPausedRef.current) {
          audio.currentTime = 0;
          audio.play().catch(() => {});
        }
      };

      audio.addEventListener('play', onPlay);
      audio.addEventListener('pause', onPause);
      audio.addEventListener('ended', onEnded);

      return () => {
        clearFade();
        audio.removeEventListener('play', onPlay);
        audio.removeEventListener('pause', onPause);
        audio.removeEventListener('ended', onEnded);
      };
    }, []);

    const rampVolume = (audio: HTMLAudioElement, target: number) => {
      clearFade();
      const startVol = audio.volume;
      const steps = Math.max(1, Math.round(FADE_DURATION_MS / FADE_STEP_MS));
      const delta = (target - startVol) / steps;
      let count = 0;

      fadeTimerRef.current = window.setInterval(() => {
        count++;
        const next = startVol + delta * count;
        if (count >= steps) {
          audio.volume = Math.max(0, Math.min(1, target));
          clearFade();
        } else {
          audio.volume = Math.max(0, Math.min(1, next));
        }
      }, FADE_STEP_MS);
    };

    const resumeWithFade = (audio: HTMLAudioElement) => {
      clearFade();
      if (audio.volume === 0 || audio.volume < 0.05) {
        audio.volume = 0;
      }
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            rampVolume(audio, TARGET_VOLUME);
          })
          .catch(() => {
            setIsPlaying(false);
          });
      } else {
        setIsPlaying(true);
        rampVolume(audio, TARGET_VOLUME);
      }
    };

    const togglePlayback = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (!audio.paused) {
        // Pause in place without resetting currentTime
        userPausedRef.current = true;
        clearFade();
        audio.pause();
        setIsPlaying(false);
      } else {
        // Resume seamlessly from exact paused position
        userPausedRef.current = false;
        resumeWithFade(audio);
      }
    };

    useImperativeHandle(ref, () => ({
      playFromGesture: () => {
        const audio = audioRef.current;
        if (!audio) return;

        // First time opening: always start cleanly from 0:00 with gentle fade-in
        if (!hasStartedOnceRef.current) {
          hasStartedOnceRef.current = true;
          userPausedRef.current = false;
          audio.currentTime = 0;
          audio.volume = 0;
          resumeWithFade(audio);
          return;
        }

        // Subsequent opens (after REPLAY WELCOME): keep playing seamlessly if already active;
        // respect the guest's choice if they manually paused the music
        if (!userPausedRef.current && audio.paused) {
          resumeWithFade(audio);
        }
      },
    }));

    return (
      <>
        {/* Globally mounted native HTML5 <audio> element — never unmounts across sections */}
        <audio ref={audioRef} loop preload="auto" playsInline aria-hidden="true">
          <source src="/music/reunited.aac" type="audio/aac" />
          <source src="/music/reunited.aac" />
        </audio>

        {/* Subtle Floating Circular Music Toggle Button */}
        <AnimatePresence>
          {visible && (
            <motion.button
              type="button"
              onClick={togglePlayback}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              aria-label={isPlaying ? 'Mute background music' : 'Play background music'}
              title={
                isPlaying
                  ? 'Pause music — Reunited by Sankar Sharma'
                  : 'Play music — Reunited by Sankar Sharma'
              }
              className="fixed bottom-5 right-5 z-[55] flex h-12 w-12 items-center justify-center rounded-full border border-gold-champagne/75 bg-gradient-to-br from-[#8A1C4B] via-[#B43D6E] to-[#DC6D98] text-gold-pale shadow-luxury transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gold-champagne focus:ring-offset-2 sm:bottom-6 sm:right-6"
            >
              {/* Soft outer pulsing glow ring while playing */}
              {isPlaying && !reducedMotion && (
                <span
                  className="pointer-events-none absolute inset-0 rounded-full border border-gold-pale/70 animate-ping"
                  style={{ animationDuration: '2.6s' }}
                  aria-hidden="true"
                />
              )}

              {/* Subtle spinning champagne-gold arc while playing */}
              {isPlaying && !reducedMotion && (
                <span
                  className="pointer-events-none absolute -inset-1 rounded-full border border-dashed border-gold-champagne/80 animate-spin"
                  style={{ animationDuration: '8s' }}
                  aria-hidden="true"
                />
              )}

              {isPlaying ? (
                <Music2
                  className={`relative h-5 w-5 text-gold-pale ${
                    !reducedMotion ? 'animate-pulse' : ''
                  }`}
                />
              ) : (
                <VolumeX className="relative h-5 w-5 text-white/90" />
              )}
            </motion.button>
          )}
        </AnimatePresence>
      </>
    );
  }
);

BackgroundMusic.displayName = 'BackgroundMusic';
