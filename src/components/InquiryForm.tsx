import React, { useState } from 'react';
import { Send, CheckCircle2, ShieldCheck, Mail, MapPin } from 'lucide-react';

export const InquiryForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    salon: 'Geneva',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    // Simulate private concierge routing API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1800);
  };

  return (
    <section id="inquiry-section" className="py-32 px-6 bg-black relative overflow-hidden border-t border-neutral-900">
      
      {/* Background Image with Dark Vignette Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 z-0 mix-blend-luminosity" 
        style={{ backgroundImage: "url('/inquiry-bg.jpg')" }} 
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/55 to-neutral-950 z-0 pointer-events-none" />

      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold-950/5 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-neutral-900/10 rounded-full blur-[100px] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-500 uppercase font-semibold">
            Private Client Relations
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-100 mt-3 font-semibold tracking-wide">
            REQUEST A PRIVATE VIEWING
          </h2>
          <p className="text-neutral-400 text-sm mt-4 max-w-lg mx-auto leading-relaxed">
            Our limited allocation chronographs are available by appointment only. Submit your inquiry to coordinate with our private concierge service.
          </p>
          <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-6" />
        </div>

        {/* Content Box */}
        <div className="glass-premium p-8 md:p-12 rounded-xl border border-gold-500/10 shadow-[0_10px_50px_rgba(0,0,0,0.5)]">
          {isSubmitted ? (
            /* Success State */
            <div className="text-center py-12 space-y-6 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(175,133,26,0.1)]">
                <CheckCircle2 className="w-8 h-8 text-gold-400" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif text-2xl text-neutral-100 font-medium">INQUIRY COMMITTED</h3>
                <p className="text-neutral-400 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <span className="text-neutral-200 font-semibold">{formData.name}</span>. A luxury client advisor has been assigned to your profile and will contact you via <span className="text-neutral-200 font-semibold">{formData.email}</span> within 24 business hours.
                </p>
              </div>
              <div className="pt-6 flex justify-center gap-6 text-xs text-neutral-500 tracking-wider">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-gold-500" /> Secure Protocol</span>
                <span className="flex items-center gap-1.5"><Mail className="w-4 h-4 text-gold-500" /> Direct Routing</span>
              </div>
            </div>
          ) : (
            /* Form Input State */
            <form onSubmit={handleSubmit} className="space-y-8">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Full Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                    Full Name <span className="text-gold-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sterling Hunt"
                    className="bg-black/40 border border-white/10 focus:border-gold-500/60 rounded px-4 py-3 text-sm text-neutral-100 outline-none transition-colors duration-300"
                  />
                </div>

                {/* Email Address */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                    Email Address <span className="text-gold-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sterling@hunt.com"
                    className="bg-black/40 border border-white/10 focus:border-gold-500/60 rounded px-4 py-3 text-sm text-neutral-100 outline-none transition-colors duration-300"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Phone Number */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="phone" className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 019-2834"
                    className="bg-black/40 border border-white/10 focus:border-gold-500/60 rounded px-4 py-3 text-sm text-neutral-100 outline-none transition-colors duration-300"
                  />
                </div>

                {/* Salon Location */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="salon" className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                    Preferred Salon location
                  </label>
                  <div className="relative">
                    <select
                      id="salon"
                      value={formData.salon}
                      onChange={(e) => setFormData({ ...formData, salon: e.target.value })}
                      className="w-full bg-black/40 border border-white/10 focus:border-gold-500/60 rounded px-4 py-3 text-sm text-neutral-100 outline-none appearance-none cursor-pointer transition-colors duration-300"
                    >
                      <option value="Geneva">Geneva (HQ Salon)</option>
                      <option value="London">London (Mayfair)</option>
                      <option value="New York">New York (Fifth Ave)</option>
                      <option value="Tokyo">Tokyo (Ginza)</option>
                      <option value="Dubai">Dubai (DIFC)</option>
                      <option value="Singapore">Singapore (Marina Bay)</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-neutral-500 text-xs">
                      ▼
                    </div>
                  </div>
                </div>

              </div>

              {/* Message */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-neutral-400 font-medium">
                  Customization Details or Notes
                </label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell us about your preferences or specified color configuration..."
                  className="bg-black/40 border border-white/10 focus:border-gold-500/60 rounded px-4 py-3 text-sm text-neutral-100 outline-none resize-none transition-colors duration-300"
                />
              </div>

              {/* Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="cursor-pointer w-full bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 disabled:from-neutral-700 disabled:to-neutral-800 disabled:text-neutral-500 text-neutral-950 font-bold uppercase tracking-widest py-4 rounded-sm flex items-center justify-center gap-3 transition-all duration-300 hover:shadow-[0_0_20px_rgba(207,168,47,0.25)]"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-neutral-950 border-t-transparent rounded-full animate-spin" />
                    <span>Encrypting Inquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Secure Inquiry</span>
                  </>
                )}
              </button>

            </form>
          )}
        </div>

        {/* Global Salons */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-t border-neutral-900 pt-16">
          {[
            { city: 'Geneva', address: 'Rue du Rhône 42' },
            { city: 'London', address: 'Bond St, Mayfair' },
            { city: 'New York', address: '5th Avenue & 57th' },
            { city: 'Tokyo', address: 'Ginza Chuo-ku' }
          ].map((salon) => (
            <div key={salon.city} className="space-y-1">
              <span className="flex items-center justify-center gap-1 text-[11px] uppercase tracking-widest text-gold-400 font-semibold">
                <MapPin className="w-3 h-3 text-gold-500" /> {salon.city}
              </span>
              <span className="block text-xs text-neutral-500">{salon.address}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
