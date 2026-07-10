import React, { useState } from 'react';
import { CreditCard, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';

export const OrderSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.address) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1800);
  };

  return (
    <section id="order-section" className="py-32 px-6 bg-black relative border-t border-neutral-900">
      
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold-950/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-sans text-xs tracking-[0.3em] text-gold-500 uppercase font-semibold">
            Acquisition
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-neutral-100 mt-3 font-semibold tracking-wide">
            SECURE ACQUISITION PORTAL
          </h2>
          <div className="w-12 h-[2px] bg-gold-500 mx-auto mt-6" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Side: Order Image Display (Smooth inspect zoom on hover) */}
          <div className="lg:col-span-6 flex justify-center items-center">
            <div className="relative glass-premium p-3 rounded-2xl overflow-hidden shadow-[0_10px_50px_rgba(207,168,47,0.12)] border border-white/5 w-full max-w-lg group cursor-zoom-in">
              <div className="overflow-hidden rounded-xl">
                <img 
                  src="/buy-showcase.jpg" 
                  alt="Chronos Watch Order Showcase" 
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-auto object-contain select-none pointer-events-none transition-transform duration-700 ease-out group-hover:scale-[1.45] origin-center"
                />
              </div>
            </div>
          </div>

          {/* Right Side: Order Card Panel */}
          <div className="lg:col-span-6">
            
            {isSubmitted ? (
              <div className="glass-premium p-10 rounded-2xl border border-gold-500/20 text-center space-y-6">
                <div className="w-16 h-16 bg-gold-500/10 border border-gold-500/40 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8 text-gold-400" />
                </div>
                <h3 className="font-serif text-2xl text-gold-100 tracking-wide">
                  ORDER PLACED SUCCESSFULLY
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed max-w-sm mx-auto">
                  Thank you for acquiring the Draco Lux Flying Tourbillon. A personal relations manager has dispatched a confirmation email to <span className="text-gold-300">{formData.email}</span> with delivery coordination parameters.
                </p>
                <div className="pt-4 border-t border-neutral-900 flex justify-center gap-6 text-xs text-neutral-500 uppercase tracking-widest">
                  <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-gold-500" /> Secure Order</span>
                  <span className="flex items-center gap-1.5"><Truck className="w-4 h-4 text-gold-500" /> Insured Delivery</span>
                </div>
              </div>
            ) : (
              <div className="glass-premium p-8 md:p-10 rounded-2xl border border-white/5 shadow-2xl space-y-8">
                
                {/* Product Summary */}
                <div className="pb-6 border-b border-neutral-900 flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-serif text-xl text-neutral-100 font-semibold">
                      Draco Lux
                    </h3>
                    <span className="text-[10px] text-gold-500 tracking-widest uppercase font-bold block mt-1">
                      18k Gold Flying Tourbillon
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-neutral-500 tracking-widest uppercase block">Acquisition Value</span>
                    <span className="text-xl font-bold font-serif text-gold-300 mt-1 block">
                      $54,500 USD
                    </span>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-bold">
                        Full Name
                      </label>
                      <input 
                        type="text" 
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-3 text-sm text-neutral-200 focus:outline-none focus:border-gold-500/50 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-bold">
                        Email Address
                      </label>
                      <input 
                        type="email" 
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-3 text-sm text-neutral-200 focus:outline-none focus:border-gold-500/50 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest text-neutral-400 font-bold">
                      Delivery Address
                    </label>
                    <input 
                      type="text" 
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="123 Luxury Ave, Geneva, Switzerland"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded px-4 py-3 text-sm text-neutral-200 focus:outline-none focus:border-gold-500/50 transition-colors"
                    />
                  </div>

                  {/* Payment Details Mock */}
                  <div className="p-5 bg-neutral-950/80 rounded border border-neutral-900 space-y-4">
                    <span className="block text-[10px] uppercase tracking-widest text-gold-500 font-bold flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5" /> SECURE ESCROW PAYMENT
                    </span>

                    <div className="space-y-2">
                      <label className="block text-[9px] uppercase tracking-widest text-neutral-500 font-bold">
                        Card Number
                      </label>
                      <input 
                        type="text" 
                        name="cardNumber"
                        required
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="•••• •••• •••• ••••"
                        className="w-full bg-neutral-900 border border-neutral-800 rounded px-4 py-2.5 text-sm text-neutral-300 focus:outline-none focus:border-gold-500/40 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="block text-[9px] uppercase tracking-widest text-neutral-500 font-bold">
                          Expiry Date
                        </label>
                        <input 
                          type="text" 
                          name="expiry"
                          required
                          value={formData.expiry}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          className="w-full bg-neutral-900 border border-neutral-800 rounded px-4 py-2.5 text-sm text-neutral-300 focus:outline-none focus:border-gold-500/40 transition-colors"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="block text-[9px] uppercase tracking-widest text-neutral-500 font-bold">
                          CVV
                        </label>
                        <input 
                          type="password" 
                          name="cvv"
                          required
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="•••"
                          className="w-full bg-neutral-900 border border-neutral-800 rounded px-4 py-2.5 text-sm text-neutral-300 focus:outline-none focus:border-gold-500/40 transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer w-full bg-gold-500 hover:bg-gold-400 disabled:bg-neutral-800 disabled:text-neutral-500 disabled:cursor-not-allowed text-neutral-950 font-semibold uppercase tracking-widest py-4 rounded transition-all duration-300 shadow-[0_4px_20px_rgba(175,133,26,0.15)] flex items-center justify-center gap-2 hover:-translate-y-0.5"
                  >
                    {isSubmitting ? 'SECURE AUTHORIZATION...' : 'PLACE SECURE ORDER'}
                  </button>

                </form>

              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
