import { useEffect, useRef, useState } from 'react';
import { WEDDING_CONFIG } from './data/weddingConfig';
import { getGuestNameFromUrl } from './utils/guestParam';
import { ambientMusic } from './utils/ambientMusic';
import { DesktopLeftPane } from './components/DesktopLeftPane';
import { CoverOverlay } from './components/CoverOverlay';
import { HeroSection3D } from './components/HeroSection3D';
import { QuoteSection } from './components/QuoteSection';
import { CoupleSection } from './components/CoupleSection';
import { CountdownSection } from './components/CountdownSection';
import { SlideshowSection } from './components/SlideshowSection';
import { GununganSection } from './components/GununganSection';
import { EventScheduleSection } from './components/EventScheduleSection';
import { DoaSection } from './components/DoaSection';
import { GallerySection } from './components/GallerySection';
import { LoveStorySection } from './components/LoveStorySection';
import { WeddingGiftSection } from './components/WeddingGiftSection';
import { RsvpWishesSection } from './components/RsvpWishesSection';
import { ClosingFooterSection } from './components/ClosingFooterSection';
import { AudioToggleButton } from './components/AudioToggleButton';

export function App() {
  const [guestName] = useState<string>(() => getGuestNameFromUrl());
  const [isOpened, setIsOpened] = useState(false);
  const [coverMounted, setCoverMounted] = useState(true);
  const [replayToken, setReplayToken] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const fixedBgImgRef = useRef<HTMLImageElement | null>(null);
  const bgJogloRef = useRef<HTMLImageElement | null>(null);
  const bgCanopyLeftRef = useRef<HTMLImageElement | null>(null);
  const bgCanopyRightRef = useRef<HTMLImageElement | null>(null);
  const bgGoldLeftRef = useRef<HTMLImageElement | null>(null);
  const bgGoldRightRef = useRef<HTMLImageElement | null>(null);
  const bgBouquetRef = useRef<HTMLImageElement | null>(null);

  // Sync dynamic --app-h CSS custom property with actual mobile visualViewport height
  useEffect(() => {
    const syncViewportHeight = () => {
      const h = Math.round(window.visualViewport?.height ?? window.innerHeight);
      document.documentElement.style.setProperty('--app-h', `${h}px`);
    };
    syncViewportHeight();
    window.addEventListener('resize', syncViewportHeight, { passive: true });
    window.addEventListener('orientationchange', syncViewportHeight, { passive: true });
    window.visualViewport?.addEventListener('resize', syncViewportHeight, { passive: true });
    return () => {
      window.removeEventListener('resize', syncViewportHeight);
      window.removeEventListener('orientationchange', syncViewportHeight);
      window.visualViewport?.removeEventListener('resize', syncViewportHeight);
    };
  }, []);

  // Lock vertical scroll before "BUKA UNDANGAN" is clicked
  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpened]);

  // Subtle scroll-linked parallax drift on the fixed backdrop column
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const sy = window.scrollY;
        if (fixedBgImgRef.current) {
          const offset = Math.min(72, sy * 0.014);
          fixedBgImgRef.current.style.transform = `scale(1.06) translate3d(0, -${offset.toFixed(
            1
          )}px, 0)`;
        }
        if (bgJogloRef.current) {
          const jY = Math.sin(sy * 0.0022) * 14;
          const jScale = 1 + Math.sin(sy * 0.0018) * 0.035;
          bgJogloRef.current.style.transform = `translate3d(0, ${jY.toFixed(
            1
          )}px, 0) scale(${jScale.toFixed(4)})`;
        }
        if (bgCanopyLeftRef.current) {
          const cX = -Math.sin(sy * 0.0032) * 8;
          const cY = Math.cos(sy * 0.0026) * 7;
          const cRot = Math.sin(sy * 0.003) * 2.5;
          bgCanopyLeftRef.current.style.transform = `translate3d(${cX.toFixed(
            1
          )}px, ${cY.toFixed(1)}px, 0) rotate(${cRot.toFixed(2)}deg)`;
        }
        if (bgCanopyRightRef.current) {
          const cX = Math.sin(sy * 0.0032) * 8;
          const cY = Math.cos(sy * 0.0026) * 7;
          const cRot = -Math.sin(sy * 0.003) * 2.5;
          bgCanopyRightRef.current.style.transform = `translate3d(${cX.toFixed(
            1
          )}px, ${cY.toFixed(1)}px, 0) scaleX(-1) rotate(${cRot.toFixed(2)}deg)`;
        }
        if (bgGoldLeftRef.current) {
          const gY = Math.sin(sy * 0.004) * 10;
          const gRot = Math.sin(sy * 0.0045) * 4;
          bgGoldLeftRef.current.style.transform = `translate3d(0, ${gY.toFixed(
            1
          )}px, 0) rotate(${gRot.toFixed(2)}deg)`;
        }
        if (bgGoldRightRef.current) {
          const gY = Math.sin(sy * 0.004) * 10;
          const gRot = -Math.sin(sy * 0.0045) * 4;
          bgGoldRightRef.current.style.transform = `translate3d(0, ${gY.toFixed(
            1
          )}px, 0) scaleX(-1) rotate(${gRot.toFixed(2)}deg)`;
        }
        if (bgBouquetRef.current) {
          const bY = Math.cos(sy * 0.003) * 8;
          const bScale = 1 + Math.sin(sy * 0.0025) * 0.025;
          bgBouquetRef.current.style.transform = `translate3d(0, ${bY.toFixed(
            1
          )}px, 0) scale(${bScale.toFixed(4)})`;
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleOpenInvitation = () => {
    window.scrollTo(0, 0);
    setIsOpened(true);
    ambientMusic.start();
    setIsMusicPlaying(true);

    // Unmount CoverOverlay cleanly right after its 950ms dissolve completes
    window.setTimeout(() => {
      setCoverMounted(false);
    }, 1050);
  };

  const handleReplay3D = () => {
    setReplayToken((prev) => prev + 1);
  };

  const handleToggleMusic = () => {
    const nextState = ambientMusic.toggle();
    setIsMusicPlaying(nextState);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#4C030A]">
      {/* Fixed Left Couple Portrait Pane (Visible on Desktop >= 768px) */}
      <DesktopLeftPane />

      {/* Right Scrollable 500px Invitation Column (Full Width on Mobile) */}
      <main id="isi" className="isi-column bg-[#4C030A] shadow-[0_0_50px_rgba(0,0,0,0.65)]">
        {/* Memonika-Style Fixed Column Backdrop Windowing (.ajaibfixed) Composed from Modular Assets */}
        <div className="fixed-column-bg overflow-hidden">
          <img
            ref={fixedBgImgRef}
            src={WEDDING_CONFIG.assets.skyBatik}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-top opacity-95"
            style={{ transform: 'scale(1.06)' }}
          />
          <img
            ref={bgJogloRef}
            src={WEDDING_CONFIG.assets.jogloPavilion}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-24 w-[90%] mx-auto h-auto opacity-30"
          />
          <img
            ref={bgCanopyLeftRef}
            src={WEDDING_CONFIG.assets.canopyBurgundy}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -left-10 -top-8 w-44 h-auto opacity-85"
          />
          <img
            ref={bgCanopyRightRef}
            src={WEDDING_CONFIG.assets.canopyBurgundy}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-8 w-44 h-auto opacity-85 scale-x-[-1]"
          />
          <img
            ref={bgGoldLeftRef}
            src={WEDDING_CONFIG.assets.goldLeaves}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-24 w-14 h-auto opacity-75"
          />
          <img
            ref={bgGoldRightRef}
            src={WEDDING_CONFIG.assets.goldLeaves}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-24 w-14 h-auto opacity-75 scale-x-[-1]"
          />
          <img
            ref={bgBouquetRef}
            src={WEDDING_CONFIG.assets.floralBouquet}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-[-6%] -bottom-4 w-[112%] max-w-none h-auto opacity-90"
          />
          <div className="absolute inset-0 bg-[#4C030A]/22" />
        </div>

        {/* Seamless In-Place Dissolving Cover Overlay */}
        {coverMounted && (
          <CoverOverlay
            guestName={guestName}
            isOpened={isOpened}
            onOpen={handleOpenInvitation}
          />
        )}

        {/* Section 1: Cinema 2.5D/3D Living Javanese Joglo Opening Stage */}
        <HeroSection3D
          isOpened={isOpened}
          replayToken={replayToken}
          onReplay3D={handleReplay3D}
        />

        {/* Section 2: QS. Ar-Rum : 21 */}
        <QuoteSection />

        {/* Section 3: Bride & Groom Profiles */}
        <CoupleSection />

        {/* Section 4: Save The Date Live Countdown */}
        <CountdownSection />

        {/* Section 5: Full-Bleed Portrait Slideshow */}
        <SlideshowSection />

        {/* Section 6: Gunungan Wayang & Invitation Intro */}
        <GununganSection />

        {/* Section 7: Akad Nikah & Resepsi Schedule Cards */}
        <EventScheduleSection />

        {/* Section 8: Doa Pengantin */}
        <DoaSection />

        {/* Section 9: Our Gallery + Lightbox */}
        <GallerySection />

        {/* Section 10: Love Story */}
        <LoveStorySection />

        {/* Section 11: Wedding Gift (Expandable Rekening & Copy) */}
        <WeddingGiftSection />

        {/* Section 12: RSVP & Live Wishes Guestbook */}
        <RsvpWishesSection guestName={guestName} />

        {/* Section 13 & 14: Closing Gratitude & Footer + Guest Link Generator */}
        <ClosingFooterSection />
      </main>

      {/* Persistent Floating Bottom-Right Audio Disc Toggle */}
      <AudioToggleButton isPlaying={isMusicPlaying} onToggle={handleToggleMusic} />
    </div>
  );
}

export default App;
