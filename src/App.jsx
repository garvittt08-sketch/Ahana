import React, { useState, useEffect, useCallback } from 'react';
import { DEFAULT_CONFIG } from './data/config';
import LoadingScreen from './components/LoadingScreen';
import CursorGlow from './components/CursorGlow';
import AudioPlayer from './components/AudioPlayer';
import HeroSection from './components/HeroSection';
import TimelineSection from './components/TimelineSection';
import MasonryGallery from './components/MasonryGallery';
import LightboxModal from './components/LightboxModal';
import FeaturedCarousel from './components/FeaturedCarousel';
import LuxuryLetter from './components/LuxuryLetter';
import ReasonsGrid from './components/ReasonsGrid';
import VideoGallery from './components/VideoGallery';
import MemoryWall from './components/MemoryWall';
import BirthdayCakeSection from './components/BirthdayCakeSection';
import StarryNightEnding from './components/StarryNightEnding';
import SecretHeartModal from './components/SecretHeartModal';
import LiveCustomizer from './components/LiveCustomizer';
import { ArrowUp } from 'lucide-react';
import { playSound } from './utils/sound';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [config, setConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('ahana_18th_config');
      return saved ? JSON.parse(saved) : DEFAULT_CONFIG;
    } catch (e) {
      return DEFAULT_CONFIG;
    }
  });
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);
  const [activeLightboxIndex, setActiveLightboxIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll Progress and Back to Top
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
      setShowBackToTop(window.scrollY > 600);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  const handleUpdateConfig = (newConfig) => {
    setConfig(newConfig);
    try {
      localStorage.setItem('ahana_18th_config', JSON.stringify(newConfig));
    } catch (e) {}
  };

  const handleResetConfig = () => {
    setConfig(DEFAULT_CONFIG);
    try {
      localStorage.removeItem('ahana_18th_config');
    } catch (e) {}
  };

  const handleStartJourney = () => {
    setIsPlayingAudio(true);
  };

  const openLightbox = (item, index = 0) => {
    setActiveLightboxItem(item);
    setActiveLightboxIndex(index);
  };

  const handleLightboxNavigate = (direction) => {
    const galleryItems = config.masonryGallery;
    let nextIndex = activeLightboxIndex + direction;
    if (nextIndex < 0) nextIndex = galleryItems.length - 1;
    if (nextIndex >= galleryItems.length) nextIndex = 0;
    setActiveLightboxIndex(nextIndex);
    setActiveLightboxItem(galleryItems[nextIndex]);
  };

  return (
    <div className="relative bg-[#090909] text-white min-h-screen selection:bg-[#D4AF37] selection:text-black">
      {/* Top Gold Scroll Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-[3px] bg-white/5 z-50 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#AA771C] via-[#D4AF37] to-[#F7E7CE] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Loading Screen */}
      {loading && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Custom Glow Cursor */}
      <CursorGlow />

      {/* Audio Player */}
      <AudioPlayer
        config={config}
        isPlaying={isPlayingAudio}
        setIsPlaying={setIsPlayingAudio}
      />

      {/* Main Experience Flow */}
      <main>
        {/* 1. Hero */}
        <HeroSection config={config} onStartJourney={handleStartJourney} />

        {/* 2. Journey Timeline */}
        <TimelineSection
          timelineData={config.timeline}
          onSelectMedia={(item) => openLightbox(item, 0)}
        />

        {/* 3. Luxury Masonry Gallery */}
        <MasonryGallery
          items={config.masonryGallery}
          onOpenLightbox={(item, idx) => openLightbox(item, idx)}
        />

        {/* 4. Featured Parallax Carousel */}
        <FeaturedCarousel items={config.carouselMemories} />

        {/* 5. Luxury Letter */}
        <LuxuryLetter letterData={config.luxuryLetter} />

        {/* 6. 18 Reasons You're Amazing */}
        <ReasonsGrid reasons={config.reasons18} />

        {/* 7. Video Gallery */}
        <VideoGallery
          videos={config.videoGallery}
          onSelectVideo={(vid) => openLightbox({ ...vid, type: 'video', url: vid.videoUrl }, 0)}
        />

        {/* 8. Interactive Memory Wall */}
        <MemoryWall
          items={config.memoryWall}
          onSelectPhoto={(photo, idx) => openLightbox({ ...photo, type: 'image', url: photo.image }, idx)}
        />

        {/* 9. Birthday Celebration Cake & Wish Engine */}
        <BirthdayCakeSection sisterName={config.sisterName} />

        {/* 10. Starry Night Ending */}
        <StarryNightEnding
          sisterName={config.sisterName}
          onReplay={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        />
      </main>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <LightboxModal
          item={activeLightboxItem}
          items={config.masonryGallery}
          onClose={() => setActiveLightboxItem(null)}
          onNavigate={handleLightboxNavigate}
        />
      )}

      {/* Secret Easter Egg Heart Modal */}
      <SecretHeartModal secretData={config.secretNote} />

      {/* Live Customizer Drawer */}
      <LiveCustomizer
        config={config}
        onUpdateConfig={handleUpdateConfig}
        onReset={handleResetConfig}
      />

      {/* Back to Top Floating Button */}
      {showBackToTop && (
        <button
          onClick={() => {
            playSound('click');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onMouseEnter={() => playSound('hover')}
          className="fixed bottom-6 left-20 z-40 p-3 rounded-full bg-[#121214]/80 border border-[#D4AF37]/40 text-[#F7E7CE] hover:bg-[#D4AF37] hover:text-black transition-all shadow-xl backdrop-blur-md"
          title="Back to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
