import React from 'react';
import { Cpu, ShieldCheck, Eye, Compass, Hourglass, Droplets, Sparkles, Sliders } from 'lucide-react';

interface SpecItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  category: string;
}

export const SpecsSection: React.FC = () => {
  const specs: SpecItem[] = [
    {
      icon: <Cpu className="w-5 h-5 text-gold-400" />,
      category: "Heart of the Watch",
      label: "Movement & Caliber",
      value: "Caliber CD-9988 Automatic Tourbillon, 37 Jewels, 28,800 vph"
    },
    {
      icon: <Hourglass className="w-5 h-5 text-gold-400" />,
      category: "Autonomy",
      label: "Power Reserve",
      value: "72 Hours dual-barrel constant force reserve mechanism"
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-gold-400" />,
      category: "Protection",
      label: "Case Material",
      value: "Grade 5 Titanium core with 18k Satin-Brushed Gold overlay"
    },
    {
      icon: <Eye className="w-5 h-5 text-gold-400" />,
      category: "Optics",
      label: "Crystal & Exhibition Caseback",
      value: "Domed Sapphire crystal with double-sided anti-reflective coating"
    },
    {
      icon: <Compass className="w-5 h-5 text-gold-400" />,
      category: "Architecture",
      label: "Dimensions",
      value: "Diameter: 42.5mm | Thickness: 12.9mm | Lug-to-Lug: 49.5mm"
    },
    {
      icon: <Droplets className="w-5 h-5 text-gold-400" />,
      category: "Sealing",
      label: "Water Resistance",
      value: "100 Meters / 10 ATM (Screw-down titanium crown with double seals)"
    },
    {
      icon: <Sparkles className="w-5 h-5 text-gold-400" />,
      category: "Artistry",
      label: "Exquisite Details",
      value: "Hand-sculpted golden dragon bezel detail with exposed balance spring"
    },
    {
      icon: <Sliders className="w-5 h-5 text-gold-400" />,
      category: "Custom Attachment",
      label: "Strap Options",
      value: "Hand-stitched genuine alligator leather & sport vulcanized rubber"
    }
  ];

  return (
    <section id="specs-section" className="relative py-32 px-6 bg-gradient-to-b from-neutral-950 to-black overflow-hidden border-t border-neutral-900">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-500 uppercase font-semibold">
            Technical Artistry
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-100 mt-3 font-semibold tracking-wide">
            SPECIFICATIONS
          </h2>
          <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-6" />
        </div>

        {/* Spec Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {specs.map((spec, index) => (
            <div 
              key={index}
              className="glass p-8 rounded-lg flex flex-col justify-between hover:border-gold-500/30 transition-all duration-500 group hover:-translate-y-1"
            >
              <div>
                <div className="w-10 h-10 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center group-hover:border-gold-500/20 transition-colors duration-500">
                  {spec.icon}
                </div>
                <span className="block text-[10px] uppercase tracking-widest text-neutral-500 font-medium mt-6">
                  {spec.category}
                </span>
                <h3 className="font-serif text-lg text-neutral-200 mt-2 font-medium tracking-wide">
                  {spec.label}
                </h3>
              </div>
              <p className="text-sm text-neutral-400 mt-6 leading-relaxed border-t border-white/5 pt-4 group-hover:text-neutral-200 transition-colors duration-500">
                {spec.value}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
