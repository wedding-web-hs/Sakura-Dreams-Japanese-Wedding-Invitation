import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SakuraStage, IntroStagePhase } from './three/SakuraStage';
import { IntroOverlay } from './components/IntroOverlay';
import { NavigationBar } from './components/NavigationBar';
import { MusicControl } from './components/MusicControl';
import { CoupleSection } from './components/CoupleSection';
import { FormalInvitationSection } from './components/FormalInvitationSection';
import { LoveStorySection } from './components/LoveStorySection';
import { CeremoniesSection } from './components/CeremoniesSection';
import { CountdownSection } from './components/CountdownSection';
import { GallerySection } from './components/GallerySection';
import { VenueMapSection } from './components/VenueMapSection';
import { RsvpSection } from './components/RsvpSection';
import { WishesSection } from './components/WishesSection';
import { sakuraAudio, SoundMood } from './audio/sakuraAudio';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [mode, setMode] = useState<'intro' | 'invitation'>('intro');
  const [introPhase, setIntroPhase] = useState<IntroStagePhase>('washi');
  const [introComplete, setIntroComplete] = useState(false);
  const [replayToken, setReplayToken] = useState(0);
  const [skipToken, setSkipToken] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicMood, setMusicMood] = useState<SoundMood>('koto');
  const [musicVolume, setMusicVolume] = useState(0.42);

  const mainRef = useRef<HTMLDivElement | null>(null);

  // Track global scroll progress for Three.js soft camera drift & nav progress line
  useEffect(() => {
    const handleScroll = () => {
      if (mode !== 'invitation') {
        setScrollProgress(0);
        return;
      }
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mode]);

  // GSAP ScrollTrigger paper transitions once invitation opens
  useEffect(() => {
    if (mode !== 'invitation' || !mainRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Gentle paper float-up & ink settle for general cards
      gsap.utils.toArray<HTMLElement>('.scroll-reveal-card').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 94%',
              once: true,
            },
          }
        );
      });

      // Scroll-controlled layered paper shifts in Love Story
      gsap.utils.toArray<HTMLElement>('.story-paper-layer').forEach((el, idx) => {
        const direction = idx % 2 === 0 ? -18 : 18;
        gsap.fromTo(
          el,
          { opacity: 0, x: direction, y: 42 },
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
            },
          }
        );
      });
    }, mainRef);

    // Refresh ScrollTrigger after DOM settles
    const tId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(tId);
      ctx.revert();
    };
  }, [mode]);

  const enterInvitation = useCallback(async (withSound: boolean) => {
    if (withSound) {
      const started = await sakuraAudio.start();
      setIsPlayingMusic(started);
    }
    setMode('invitation');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleSkipIntro = useCallback(() => {
    setSkipToken((t) => t + 1);
    setIntroComplete(true);
    setIntroPhase('complete');
    setMode('invitation');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroComplete(false);
    setIntroPhase('washi');
    setMode('intro');
    setReplayToken((t) => t + 1);
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const playing = await sakuraAudio.toggle();
    setIsPlayingMusic(playing);
  }, []);

  const handleMoodChange = useCallback((nextMood: SoundMood) => {
    setMusicMood(nextMood);
    sakuraAudio.setMood(nextMood);
  }, []);

  const handleVolumeChange = useCallback((nextVol: number) => {
    setMusicVolume(nextVol);
    sakuraAudio.setVolume(nextVol);
  }, []);

  return (
    <>
      {/* Persistent 3D Three.js Stage: Washi Paper Screen, Self-Painting Ink Landscape, Folding Card & Falling Petals */}
      <SakuraStage
        mode={mode}
        replayToken={replayToken}
        skipToken={skipToken}
        scrollProgress={scrollProgress}
        onPhaseChange={setIntroPhase}
        onIntroComplete={() => setIntroComplete(true)}
      />

      {/* Organic Mulberry Washi Grain Filter Overlay */}
      <div className="washi-grain-overlay" aria-hidden="true" />

      {/* 3D Opening Calligraphy Overlay */}
      <IntroOverlay
        visible={mode === 'intro'}
        phase={introPhase}
        introComplete={introComplete}
        onEnterWithSound={() => enterInvitation(true)}
        onEnterSilently={() => enterInvitation(false)}
        onSkip={handleSkipIntro}
      />

      {/* Minimal Header Navigation */}
      <NavigationBar
        visible={mode === 'invitation'}
        scrollProgress={scrollProgress}
        onReplayIntro={handleReplayIntro}
      />

      {/* Main Handcrafted Wedding Invitation */}
      <main
        ref={mainRef}
        className={`invitation-main ${mode === 'intro' ? 'is-intro-locked' : ''}`}
      >
        <CoupleSection />
        <FormalInvitationSection />
        <LoveStorySection />
        <CeremoniesSection />
        <CountdownSection />
        <GallerySection />
        <VenueMapSection />
        <RsvpSection />
        <WishesSection onReplayIntro={handleReplayIntro} />
      </main>

      {/* Ambient Koto & Furin Music Seal Control */}
      <MusicControl
        isPlaying={isPlayingMusic}
        mood={musicMood}
        volume={musicVolume}
        onTogglePlay={handleToggleMusic}
        onMoodChange={handleMoodChange}
        onVolumeChange={handleVolumeChange}
      />
    </>
  );
};

export default App;
