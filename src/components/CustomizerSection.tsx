import React from 'react';

export const CustomizerSection: React.FC = () => {
  return (
    <section id="customizer-section" className="py-32 px-6 bg-black relative border-t border-neutral-900">
      
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-gold-950/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-500 uppercase font-semibold">
            Fine Horology
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-100 mt-3 font-semibold tracking-wide">
            THE CHRONOS SHOWCASE
          </h2>
          <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-6" />
        </div>

        {/* Showcase Image Display */}
        <div className="flex justify-center items-center">
          <div className="relative glass-premium p-3 rounded-2xl overflow-hidden shadow-[0_10px_50px_rgba(207,168,47,0.12)] border border-white/5">
            <img 
              src="/customizer-showcase.jpg" 
              alt="Chronos Gold Tourbillon Showcase" 
              loading="eager"
              fetchPriority="high"
              className="max-w-full h-auto max-h-[700px] object-contain rounded-xl select-none pointer-events-none"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
