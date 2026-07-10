import React, { useState, useEffect, useRef } from 'react';

interface NavbarProps {
  activeSection?: string;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection = 'Genesis' }) => {
  const [isMorphed, setIsMorphed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [displayText, setDisplayText] = useState(activeSection);
  const [textAnimClass, setTextAnimClass] = useState('opacity-100 translate-y-0 blur-0');
  
  // Magnetic coordinates
  const [mousePos, setMousePos] = useState({ x: 0, y: 0, rx: 0, ry: 0 });
  const navRef = useRef<HTMLDivElement | null>(null);

  // Monitor window scroll to trigger morphing state
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > 120) {
        setIsMorphed(true);
      } else {
        setIsMorphed(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle active section title slide-fade-blur transition
  useEffect(() => {
    if (activeSection === displayText) return;

    // Start exit animation
    setTextAnimClass('opacity-0 -translate-y-2 blur-[6px]');

    const timeout = setTimeout(() => {
      setDisplayText(activeSection);
      // Position incoming text below with blur
      setTextAnimClass('opacity-0 translate-y-2 blur-[6px]');
      
      // Request frame alignment to slide in
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTextAnimClass('opacity-100 translate-y-0 blur-0');
        });
      });
    }, 250);

    return () => clearTimeout(timeout);
  }, [activeSection, displayText]);

  // Magnetic hover and 3D tilt calculation
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!navRef.current) return;
      const rect = navRef.current.getBoundingClientRect();
      const navCenterX = rect.left + rect.width / 2;
      const navCenterY = rect.top + rect.height / 2;

      const dx = e.clientX - navCenterX;
      const dy = e.clientY - navCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const threshold = 220; // proximity check boundary
      if (distance < threshold) {
        const factor = (threshold - distance) / threshold; // 0 to 1
        
        // Translation offsets (magnetic pull)
        const tx = (dx / distance) * factor * 14;
        const ty = (dy / distance) * factor * 8;

        // 3D rotation angles (tilt)
        const rx = -(dy / distance) * factor * 7;
        const ry = (dx / distance) * factor * 9;

        setMousePos({ x: tx, y: ty, rx, ry });
      } else {
        setMousePos({ x: 0, y: 0, rx: 0, ry: 0 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isExpanded = !isMorphed || isHovered;
  const easePremium = 'cubic-bezier(0.16, 1, 0.3, 1)'; // Apple Premium Ease Out

  return (
    <div 
      className="fixed top-5 left-1/2 z-50 w-full flex justify-center pointer-events-none select-none"
      style={{
        perspective: '1000px',
        transform: `translate3d(-50%, 0, 0)`,
      }}
    >
      {/* 3D Container with Magnetic translation and rotation */}
      <div
        ref={navRef}
        className="relative w-full max-w-7xl flex justify-center pointer-events-auto transition-transform duration-300 ease-out"
        style={{
          transform: `translate3d(${mousePos.x}px, ${mousePos.y}px, 0) rotateX(${mousePos.rx}deg) rotateY(${mousePos.ry}deg)`,
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* GPU-Accelerated Dynamic Shadow Layer 1: Soft Black Shadow (Full State) */}
        <div 
          className="absolute inset-0 rounded-full bg-black/60 blur-lg pointer-events-none transition-all duration-700 will-change-transform-opacity"
          style={{
            transitionTimingFunction: easePremium,
            opacity: isExpanded ? 0.75 : 0,
            transform: isExpanded ? 'scale(0.98) translate3d(0, 8px, 0)' : 'scale(0.6) translate3d(0, 0, 0)',
          }}
        />

        {/* GPU-Accelerated Dynamic Shadow Layer 2: Gold Glow Shadow (Morphed Capsule State) */}
        <div 
          className="absolute inset-0 rounded-full bg-gold-500/10 blur-xl pointer-events-none transition-all duration-700 will-change-transform-opacity"
          style={{
            transitionTimingFunction: easePremium,
            opacity: !isExpanded ? 0.85 : 0,
            transform: !isExpanded ? 'scale(1.08) translate3d(0, 4px, 0)' : 'scale(0.8) translate3d(0, 0, 0)',
          }}
        />

        {/* Main Morphing Pill Navigation */}
        <nav 
          className={`flex items-center justify-between border transition-all duration-800 will-change-[max-width,height,border-color,background-color] overflow-hidden ${
            isExpanded 
              ? 'w-[calc(100%-40px)] max-w-7xl h-18 px-6 rounded-3xl bg-neutral-950/45 border-white/5 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]' 
              : 'w-full max-w-[200px] h-13 px-4 rounded-full bg-neutral-950/75 border-gold-500/20 backdrop-blur-xl shadow-[inset_0_1px_2px_rgba(207,168,47,0.1)]'
          }`}
          style={{
            transitionTimingFunction: easePremium,
          }}
        >
          {/* 1. Left Elements: Brand Logo & Title (visible in Full state) */}
          <div 
            className={`flex items-center gap-3 cursor-pointer group shrink-0 transition-all duration-500 will-change-transform-opacity ${
              isExpanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6 pointer-events-none'
            }`}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <img 
              src="/logo-dragon.png" 
              alt="Draco Lux Logo" 
              className="w-10 h-10 object-contain transition-all duration-300"
            />
            <span className="font-serif text-lg font-bold tracking-[0.25em] text-gold-100 group-hover:text-gold-300 transition-all duration-300">
              Draco Lux
            </span>
          </div>

          {/* 2. Middle Elements: Nav Links (visible in Full state) */}
          <div 
            className={`hidden md:flex items-center gap-8 transition-all duration-500 delay-75 will-change-transform-opacity ${
              isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
            }`}
          >
            {[
              { label: 'Genesis', target: 'hero-section' },
              { label: 'Movement', target: 'second-section' },
              { label: 'Craftsmanship', target: 'third-section' },
              { label: 'Specifications', target: 'specs-section' },
              { label: 'Customizer', target: 'customizer-section' },
              { label: 'Buy', target: 'order-section' }
            ].map((link) => {
              const isActive = activeSection.toLowerCase() === link.label.toLowerCase();
              return (
                <button
                  key={link.label}
                  onClick={() => scrollToSection(link.target)}
                  className={`text-xs font-semibold uppercase tracking-widest cursor-pointer relative py-2 transition-all duration-300 ${
                    isActive ? 'text-gold-400' : 'text-neutral-400 hover:text-gold-200'
                  }`}
                >
                  {link.label}
                  <span 
                    className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-gold-600 to-gold-400 transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 hover:w-full'
                    }`} 
                  />
                </button>
              );
            })}
          </div>

          {/* 3. Right Elements: Premium CTA Button (visible in Full state) */}
          <div 
            className={`shrink-0 transition-all duration-500 will-change-transform-opacity ${
              isExpanded ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
            }`}
          >
            {/* Desktop / Tablet: Request Private Viewing */}
            <button
              onClick={() => scrollToSection('inquiry-section')}
              className="hidden sm:inline-block cursor-pointer px-5 py-2.5 text-xs font-bold uppercase tracking-widest text-gold-300 hover:text-neutral-950 border border-gold-500/50 hover:bg-gold-500 rounded-sm transition-all duration-500 ease-out hover:shadow-[0_0_15px_rgba(207,168,47,0.3)]"
            >
              Request Private Viewing
            </button>

            {/* Mobile Devices: Buy */}
            <button
              onClick={() => scrollToSection('order-section')}
              className="inline-block sm:hidden cursor-pointer px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-neutral-950 bg-gold-500 hover:bg-gold-400 rounded-sm transition-all duration-300"
            >
              Buy
            </button>
          </div>

          {/* 4. Center Elements: Active Section Label (visible only in Morphed state) */}
          <div 
            className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-all duration-500 will-change-transform-opacity ${
              !isExpanded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
            }`}
          >
            <span 
              className={`font-serif text-sm font-semibold tracking-[0.25em] text-gold-200 select-none transform transition-all duration-300 ease-out ${textAnimClass}`}
            >
              {displayText}
            </span>
          </div>

        </nav>
      </div>
    </div>
  );
};
