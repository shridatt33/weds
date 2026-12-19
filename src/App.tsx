import React, { Suspense, useCallback, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { useReducedMotion } from './hooks/useReducedMotion';
import { IntroScreen } from './components/IntroScreen';
import { PetalShower } from './components/PetalShower';
import { AmbientButterflies } from './components/AmbientButterflies';
import {
  BackgroundMusic,
  type BackgroundMusicHandle,
} from './components/BackgroundMusic';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { CountdownSection } from './components/CountdownSection';
import { InvitationSection } from './components/InvitationSection';
import { OurStorySection } from './components/OurStorySection';
import { GallerySection } from './components/GallerySection';
import { WeddingDetailsSection } from './components/WeddingDetailsSection';
import { FinalSection } from './components/FinalSection';

const WeddingScene3D = React.lazy(() =>
  import('./components/WeddingScene3D').then((m) => ({ default: m.WeddingScene3D }))
);

export function App() {
  const reducedMotion = useReducedMotion();
  const [entered, setEntered] = useState(false);
  const [hasOpenedOnce, setHasOpenedOnce] = useState(false);
  const [ambientEnabled, setAmbientEnabled] = useState(true);
  const [showerKey, setShowerKey] = useState(0);
  const musicRef = useRef<BackgroundMusicHandle>(null);

  const handleEnter = () => {
    // Trigger background music synchronously inside the "TAP TO OPEN" user gesture
    musicRef.current?.playFromGesture();
    setHasOpenedOnce(true);
    setEntered(true);
    setShowerKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayIntro = () => {
    setShowerKey(0);
    setEntered(false);
  };

  const handleShowerComplete = useCallback(() => {
    setShowerKey(0);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-ink">
        {/* Background Wedding Music ("Reunited" by Sankar Sharma) */}
        <BackgroundMusic ref={musicRef} visible={hasOpenedOnce} reducedMotion={reducedMotion} />

        {/* Graceful Opening Flower Petal Shower (replays on every "TAP TO OPEN") */}
        <PetalShower
          showerKey={showerKey}
          reducedMotion={reducedMotion}
          onComplete={handleShowerComplete}
        />

        {/* Full-Screen 3D Introduction Screen */}
        <AnimatePresence>
          {!entered && (
            <IntroScreen onEnter={handleEnter} reducedMotion={reducedMotion} />
          )}
        </AnimatePresence>

        {/* Main Wedding Invitation Website */}
        <div
          className={`transition-opacity duration-700 ${
            entered ? 'opacity-100' : 'pointer-events-none h-screen overflow-hidden opacity-0'
          }`}
        >
          {/* Lightweight Ambient 3D Falling Petals & Butterflies */}
          {entered && ambientEnabled && !reducedMotion && (
            <Suspense fallback={null}>
              <WeddingScene3D mode="ambient" reducedMotion={reducedMotion} />
            </Suspense>
          )}

          {/* Subtle Live Translucent Butterflies & Floating Gold Sparkles Across Entire Page */}
          {entered && (
            <AmbientButterflies enabled={ambientEnabled} reducedMotion={reducedMotion} />
          )}

          <Header
            onReplayIntro={handleReplayIntro}
            ambientEnabled={ambientEnabled && !reducedMotion}
            onToggleAmbient={() => setAmbientEnabled((prev) => !prev)}
          />

          <main className="relative z-20">
            <HeroSection reducedMotion={reducedMotion} />
            <CountdownSection />
            <InvitationSection />
            <OurStorySection reducedMotion={reducedMotion} />
            <GallerySection />
            <WeddingDetailsSection />
          </main>

          <div className="relative z-20">
            <FinalSection onReplayIntro={handleReplayIntro} />
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
