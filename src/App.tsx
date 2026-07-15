import { useRef, useState, useEffect } from 'react';
import { ScrollCanvas } from './components/ScrollCanvas';
import { Navbar } from './components/Navbar';
import { SpecsSection } from './components/SpecsSection';
import { CustomizerSection } from './components/CustomizerSection';
import { OrderSection } from './components/OrderSection';
import { InquiryForm } from './components/InquiryForm';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Analytics } from '@vercel/analytics/react';

function App() {
  const heroTrackRef = useRef<HTMLDivElement | null>(null);
  const secondTrackRef = useRef<HTMLDivElement | null>(null);
  const thirdTrackRef = useRef<HTMLDivElement | null>(null);

  const heroPinRef = useRef<HTMLDivElement | null>(null);
  const secondPinRef = useRef<HTMLDivElement | null>(null);
  const thirdPinRef = useRef<HTMLDivElement | null>(null);

  const [activeSection, setActiveSection] = useState('Genesis');

  // Scroll Progress states (0.0 to 1.0)
  const [progresses, setProgresses] = useState({
    hero: 0,
    second: 0,
    third: 0,
  });

  // Preloading progress states
  const [heroLoadingProgress, setHeroLoadingProgress] = useState(0);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [showPreloader, setShowPreloader] = useState(true);

  // 1. Initialize Lenis Smooth Scroll and synchronize with GSAP ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Optimize GSAP ScrollTrigger for mobile devices to prevent height jumps
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  // 2. Active Section Observers using GSAP ScrollTrigger
  useEffect(() => {
    if (!heroLoaded) return;

    const sections = [
      { id: 'hero-section', label: 'Genesis' },
      { id: 'second-section', label: 'Movement' },
      { id: 'third-section', label: 'Craftsmanship' },
      { id: 'specs-section', label: 'Specifications' },
      { id: 'customizer-section', label: 'Customizer' },
      { id: 'order-section', label: 'Buy' },
      { id: 'inquiry-section', label: 'Inquiry' }
    ];

    const triggers: ScrollTrigger[] = [];

    // Delay slightly to ensure elements are mounted in DOM
    const timer = setTimeout(() => {
      sections.forEach((sec) => {
        const el = document.getElementById(sec.id);
        if (el) {
          const trigger = ScrollTrigger.create({
            trigger: el,
            start: 'top 45%',
            end: 'bottom 45%',
            onToggle: (self) => {
              if (self.isActive) {
                setActiveSection(sec.label);
              }
            }
          });
          triggers.push(trigger);
        }
      });
    }, 150);

    return () => {
      clearTimeout(timer);
      triggers.forEach(t => t.kill());
    };
  }, [heroLoaded]);

  // 3. Parallax Background Typography timelines
  useEffect(() => {
    if (!heroLoaded) return;

    const tweens: gsap.core.Timeline[] = [];

    const setupParallax = (className: string, triggerId: string) => {
      const el = document.querySelector(`.${className}`);
      const triggerEl = document.getElementById(triggerId);
      if (el && triggerEl) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        });

        tl.fromTo(el, 
          { yPercent: 40, scale: 0.8, opacity: 0, filter: 'blur(20px)' },
          { yPercent: 0, scale: 1.0, opacity: 0.07, filter: 'blur(0px)', ease: 'power1.out', duration: 1 }
        )
        .to(el, 
          { yPercent: -40, scale: 1.2, opacity: 0, filter: 'blur(20px)', ease: 'power1.in', duration: 1 }
        );

        tweens.push(tl);
      }
    };

    // Delay slightly to let layout stabilize
    const timer = setTimeout(() => {
      setupParallax('hero-bg-text', 'hero-section');
      setupParallax('second-bg-text', 'second-section');
      setupParallax('third-bg-text', 'third-section');
      setupParallax('specs-bg-text', 'specs-section');
      setupParallax('order-bg-text', 'order-section');
    }, 250);

    return () => {
      clearTimeout(timer);
      tweens.forEach(t => {
        if (t.scrollTrigger) t.scrollTrigger.kill();
        t.kill();
      });
    };
  }, [heroLoaded]);

  // Monitor scroll progress across all tracks
  useEffect(() => {
    const handleScroll = () => {
      const viewportHeight = window.innerHeight;

      // Hero Track
      if (heroTrackRef.current) {
        const rect = heroTrackRef.current.getBoundingClientRect();
        const total = rect.height - viewportHeight;
        let p = -rect.top / total;
        p = Math.max(0, Math.min(1, p));
        setProgresses((prev) => ({ ...prev, hero: p }));
      }

      // Second Track
      if (secondTrackRef.current) {
        const rect = secondTrackRef.current.getBoundingClientRect();
        const total = rect.height - viewportHeight;
        let p = -rect.top / total;
        p = Math.max(0, Math.min(1, p));
        setProgresses((prev) => ({ ...prev, second: p }));
      }

      // Third Track
      if (thirdTrackRef.current) {
        const rect = thirdTrackRef.current.getBoundingClientRect();
        const total = rect.height - viewportHeight;
        let p = -rect.top / total;
        p = Math.max(0, Math.min(1, p));
        setProgresses((prev) => ({ ...prev, third: p }));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Trigger on mount

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Handle preloader fading out once the first section is ready
  useEffect(() => {
    if (heroLoaded) {
      const timer = setTimeout(() => {
        setShowPreloader(false);
      }, 800); // give the user a moment to see the 100% completion
      return () => clearTimeout(timer);
    }
  }, [heroLoaded]);

  const handleHeroProgress = (loaded: number, total: number) => {
    const percent = Math.round((loaded / total) * 100);
    setHeroLoadingProgress(percent);
  };

  return (
    <div className="relative bg-neutral-950 text-neutral-100 min-h-screen selection:bg-gold-500/20 selection:text-gold-200">
      
      {/* 1. Global Preloader */}
      {showPreloader && (
        <div 
          className={`fixed inset-0 bg-neutral-950 z-[100] flex flex-col items-center justify-center transition-opacity duration-1000 ease-out ${
            heroLoaded ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <div className="text-center max-w-md px-6 space-y-8 flex flex-col items-center">
            
            {/* Logo Icon */}
            <div className="animate-pulse-slow">
              <img 
                src="/logo-dragon.png" 
                alt="Dragon Breath Logo" 
                className="w-32 h-32 object-contain"
              />
            </div>

            {/* Typography Title */}
            <div className="space-y-2">
              <h1 className="font-serif text-3xl md:text-4xl tracking-[0.25em] text-gold-100 font-extrabold uppercase">
                Draco Lux
              </h1>
              <p className="text-xs uppercase tracking-[0.4em] text-neutral-500 font-semibold">
                Caliber CD-9988 Assembly
              </p>
            </div>

            {/* Progress Display */}
            <div className="w-64 space-y-3">
              <div className="h-[2px] w-full bg-neutral-900 relative overflow-hidden rounded-full">
                <div 
                  className="h-full bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-300 ease-out" 
                  style={{ width: `${heroLoadingProgress}%` }}
                />
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-neutral-500 font-bold">
                <span>Calibrating Gears</span>
                <span className="text-gold-400">{heroLoadingProgress}%</span>
              </div>
            </div>

            <span className="text-[9px] uppercase tracking-widest text-neutral-600 italic block mt-12">
              Bespoke Haute Horlogerie
            </span>
          </div>
        </div>
      )}

      {/* 2. Global Navbar */}
      <Navbar activeSection={activeSection} />

      {/* 3. Hero Section (Track 1) */}
      <div 
        id="hero-section"
        ref={heroTrackRef} 
        className="relative w-full h-[300vh] md:h-[500vh] bg-black z-10"
      >
        <div ref={heroPinRef} className="sticky top-0 left-0 w-full h-screen overflow-hidden z-10">
          
          {/* Parallax Background Typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
            <span className="hero-bg-text font-serif text-[15vw] font-black uppercase tracking-[0.25em] text-neutral-900/5 select-none leading-none will-change-transform">
              GENESIS
            </span>
          </div>

          {/* Scroll Canvas Background */}
          <ScrollCanvas
            containerRef={heroTrackRef}
            pinRef={heroPinRef}
            folderPath="frames/Hero"
            startFrame={1}
            endFrame={239}
            onProgress={handleHeroProgress}
            onBaselineLoaded={() => setHeroLoaded(true)}
            easeFactor={0.08}
          />

          {/* Vignette Overlay */}
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/45 to-black z-10 pointer-events-none" />

          {/* Text Overlays depending on scroll progress */}
          
          {/* Title 1: Genesis */}
          <div 
            className="absolute inset-y-0 left-0 w-full md:max-w-2xl flex flex-col items-start justify-center text-left pl-8 md:pl-24 pr-8 z-20 pointer-events-none transition-all duration-700 ease-out"
            style={{
              opacity: progresses.hero >= 0 && progresses.hero < 0.28 ? 1 : 0,
              transform: `translateY(${progresses.hero * -60}px)`,
            }}
          >
            <span className="text-xs uppercase tracking-[0.45em] text-gold-500 font-bold">
              The Genesis
            </span>
            <h2 className="font-serif text-4xl md:text-7xl font-extrabold tracking-wider mt-3 text-gold-gradient">
              Draco Lux
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-neutral-400 max-w-sm mt-6 leading-relaxed">
              A revolution in mechanical watchmaking.
            </p>
          </div>

          {/* Title 2: Escapement */}
          <div 
            className="absolute inset-y-0 left-0 w-full md:max-w-2xl flex flex-col items-start justify-center text-left pl-8 md:pl-24 pr-8 z-20 pointer-events-none transition-all duration-700 ease-out"
            style={{
              opacity: progresses.hero >= 0.35 && progresses.hero < 0.63 ? 1 : 0,
              transform: `translateY(${(progresses.hero - 0.45) * -60}px)`,
            }}
          >
            <span className="text-xs uppercase tracking-[0.45em] text-gold-500 font-bold">
              The Movement
            </span>
            <h2 className="font-serif text-3xl md:text-6xl font-bold tracking-wide mt-3 text-neutral-100">
              FLYING TOURBILLON
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-neutral-400 max-w-md mt-6 leading-relaxed">
              Defying gravitational force with elegant micro-mechanics.
            </p>
          </div>

          {/* Title 3: Case finish */}
          <div 
            className="absolute inset-y-0 left-0 w-full md:max-w-2xl flex flex-col items-start justify-center text-left pl-8 md:pl-24 pr-8 z-20 pointer-events-none transition-all duration-700 ease-out"
            style={{
              opacity: progresses.hero >= 0.70 ? 1 : 0,
              transform: `translateY(${(progresses.hero - 0.8) * -60}px)`,
            }}
          >
            <span className="text-xs uppercase tracking-[0.45em] text-gold-500 font-bold">
              The Materials
            </span>
            <h2 className="font-serif text-3xl md:text-6xl font-bold tracking-wide mt-3 text-neutral-100">
              SATIN-FINISHED GOLD
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-neutral-400 max-w-md mt-6 leading-relaxed">
              Grade 5 Titanium core layered with 18k solid gold.
            </p>
          </div>



        </div>
      </div>

      {/* 4. Second Section (Track 2) */}
      <div 
        id="second-section"
        ref={secondTrackRef} 
        className="relative w-full h-[300vh] md:h-[500vh] bg-black z-20"
      >
        <div ref={secondPinRef} className="sticky top-0 left-0 w-full h-screen overflow-hidden z-20">
          
          {/* Parallax Background Typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
            <span className="second-bg-text font-serif text-[15vw] font-black uppercase tracking-[0.25em] text-neutral-900/5 select-none leading-none will-change-transform">
              MOVEMENT
            </span>
          </div>
          
          <ScrollCanvas
            containerRef={secondTrackRef}
            pinRef={secondPinRef}
            folderPath="frames/Second"
            startFrame={1}
            endFrame={240}
            easeFactor={0.08}
          />

          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/45 to-black z-10 pointer-events-none" />

          {/* Overlay Copy for Track 2 */}
          <div 
            className="absolute inset-y-0 left-0 w-full md:max-w-2xl flex flex-col items-start justify-center text-left pl-8 md:pl-24 pr-8 z-20 pointer-events-none transition-all duration-700 ease-out"
            style={{
              opacity: progresses.second >= 0.05 && progresses.second < 0.35 ? 1 : 0,
              transform: `translateY(${(progresses.second - 0.2) * -60}px)`,
            }}
          >
            <span className="text-xs uppercase tracking-[0.45em] text-gold-500 font-bold">
              Exquisite Caliber
            </span>
            <h2 className="font-serif text-3xl md:text-6xl font-bold tracking-wide mt-3 text-neutral-100">
              CD-9988 HEARTBEAT
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-neutral-400 max-w-sm mt-6 leading-relaxed">
              37 rubies reducing friction inside the golden dragon gear system.
            </p>
          </div>

          <div 
            className="absolute inset-y-0 left-0 w-full md:max-w-2xl flex flex-col items-start justify-center text-left pl-8 md:pl-24 pr-8 z-20 pointer-events-none transition-all duration-700 ease-out"
            style={{
              opacity: progresses.second >= 0.40 && progresses.second < 0.70 ? 1 : 0,
              transform: `translateY(${(progresses.second - 0.55) * -60}px)`,
            }}
          >
            <span className="text-xs uppercase tracking-[0.45em] text-gold-500 font-bold">
              Power Unleashed
            </span>
            <h2 className="font-serif text-3xl md:text-6xl font-bold tracking-wide mt-3 text-neutral-100">
              72-HOUR RESERVE
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-neutral-400 max-w-md mt-6 leading-relaxed">
              Continuous power delivery through double spring barrels.
            </p>
          </div>

          <div 
            className="absolute inset-y-0 left-0 w-full md:max-w-2xl flex flex-col items-start justify-center text-left pl-8 md:pl-24 pr-8 z-20 pointer-events-none transition-all duration-700 ease-out"
            style={{
              opacity: progresses.second >= 0.75 ? 1 : 0,
              transform: `translateY(${(progresses.second - 0.85) * -60}px)`,
            }}
          >
            <span className="text-xs uppercase tracking-[0.45em] text-gold-500 font-bold">
              The Detail
            </span>
            <h2 className="font-serif text-3xl md:text-6xl font-bold tracking-wide mt-3 text-neutral-100">
              SKELETONIZED DESIGN
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-neutral-400 max-w-sm mt-6 leading-relaxed">
              A crystal bridge offering a clear view of the ticking wheels.
            </p>
          </div>

        </div>
      </div>

      {/* 5. Third Section (Track 3) */}
      <div 
        id="third-section"
        ref={thirdTrackRef} 
        className="relative w-full h-[250vh] md:h-[400vh] bg-black z-30"
      >
        <div ref={thirdPinRef} className="sticky top-0 left-0 w-full h-screen overflow-hidden z-30">
          
          {/* Parallax Background Typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
            <span className="third-bg-text font-serif text-[15vw] font-black uppercase tracking-[0.25em] text-neutral-900/5 select-none leading-none will-change-transform">
              CRAFT
            </span>
          </div>
          
          <ScrollCanvas
            containerRef={thirdTrackRef}
            pinRef={thirdPinRef}
            folderPath="frames/Third"
            startFrame={10}
            endFrame={160}
            easeFactor={0.08}
          />

          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/45 to-black z-10 pointer-events-none" />

          {/* Overlay Copy for Track 3 */}
          <div 
            className="absolute inset-y-0 left-0 w-full md:max-w-2xl flex flex-col items-start justify-center text-left pl-8 md:pl-24 pr-8 z-20 pointer-events-none transition-all duration-700 ease-out"
            style={{
              opacity: progresses.third >= 0.05 && progresses.third < 0.45 ? 1 : 0,
              transform: `translateY(${(progresses.third - 0.25) * -60}px)`,
            }}
          >
            <span className="text-xs uppercase tracking-[0.45em] text-gold-500 font-bold">
              Artistic Engraving
            </span>
            <h2 className="font-serif text-3xl md:text-6xl font-bold tracking-wide mt-3 text-neutral-100">
              THE GOLDEN SCALES
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-neutral-400 max-w-sm mt-6 leading-relaxed">
              Each dragon scale is individually sculpted using micro-chisels under microscopy.
            </p>
          </div>

          <div 
            className="absolute inset-y-0 left-0 w-full md:max-w-2xl flex flex-col items-start justify-center text-left pl-8 md:pl-24 pr-8 z-20 pointer-events-none transition-all duration-700 ease-out"
            style={{
              opacity: progresses.third >= 0.50 ? 1 : 0,
              transform: `translateY(${(progresses.third - 0.7) * -60}px)`,
            }}
          >
            <span className="text-xs uppercase tracking-[0.45em] text-gold-500 font-bold">
              Final Assembly
            </span>
            <h2 className="font-serif text-3xl md:text-6xl font-bold tracking-wide mt-3 text-neutral-100">
              LEGACY COMPLETED
            </h2>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-neutral-400 max-w-sm mt-6 leading-relaxed">
              A timepiece designed for those who command their destiny.
            </p>
          </div>

        </div>
      </div>

      {/* 6. Technical Specifications Section - Pinned Stack Overlay */}
      <div className="relative z-40 bg-neutral-950 shadow-[0_-20px_50px_rgba(0,0,0,0.95)]">
        
        {/* Specs Section Wrapper */}
        <div id="specs-section" className="relative">
          {/* Parallax Background Typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
            <span className="specs-bg-text font-serif text-[15vw] font-black uppercase tracking-[0.25em] text-neutral-900/5 select-none leading-none will-change-transform">
              SPECS
            </span>
          </div>
          <SpecsSection />
        </div>

        {/* Customizer Section Wrapper */}
        <div id="customizer-section">
          <CustomizerSection />
        </div>
        
        {/* Showcase Image Section */}
        <section className="py-20 px-6 bg-black relative border-t border-neutral-900">
          <div className="max-w-7xl mx-auto flex justify-center items-center">
            <div className="relative glass-premium p-3 rounded-2xl overflow-hidden shadow-[0_10px_50px_rgba(207,168,47,0.12)] border border-white/5">
              <img 
                src="/inquiry-bg.jpg" 
                alt="Chronos Tourbillon Showcase" 
                loading="eager"
                fetchPriority="high"
                className="max-w-full h-auto max-h-[700px] object-contain rounded-xl select-none pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* Order Section Wrapper */}
        <div id="order-section" className="relative">
          {/* Parallax Background Typography */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
            <span className="order-bg-text font-serif text-[15vw] font-black uppercase tracking-[0.25em] text-neutral-900/5 select-none leading-none will-change-transform">
              ACQUIRE
            </span>
          </div>
          <OrderSection />
        </div>

        {/* Inquiry Form Section Wrapper */}
        <div id="inquiry-section">
          <InquiryForm />
        </div>
        
        {/* Premium Footer */}
        <footer className="bg-neutral-950 border-t border-neutral-900 py-16 px-6 relative z-10 text-neutral-500 text-xs">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
            
            <div className="flex items-center gap-2.5">
              <img 
                src="/logo-dragon.png" 
                alt="Dragon Breath Logo" 
                className="w-12 h-12 object-contain"
              />
              <span className="font-serif tracking-[0.25em] text-gold-100 font-bold text-sm">
                Draco Lux
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-8">
              <a href="#hero-section" className="hover:text-gold-400 transition-colors">Genesis</a>
              <a href="#second-section" className="hover:text-gold-400 transition-colors">Movement</a>
              <a href="#third-section" className="hover:text-gold-400 transition-colors">Craft</a>
              <a href="#specs-section" className="hover:text-gold-400 transition-colors">Specifications</a>
            </div>

            <div className="text-center md:text-right space-y-1">
              <p>© {new Date().getFullYear()} Draco Lux Manufacture. All Rights Reserved.</p>
              <p className="text-[10px] text-neutral-600">Bespoke luxury watchmaking. Geneva, Switzerland.</p>
            </div>

          </div>
        </footer>
      </div>
      <Analytics />
    </div>
  );
}

export default App;
