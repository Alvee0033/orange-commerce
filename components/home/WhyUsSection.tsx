import React from 'react';
import { Check, ShieldCheck, Truck, RefreshCw, CreditCard } from 'lucide-react';

const WhyUsSection = () => {
  return (
    <section className="py-16 bg-primary-light relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 border-[40px] border-primary/5 rounded-full translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-48 h-48 border-[20px] border-primary/5 rotate-45 -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-dark leading-tight">
              Why Choose <span className="text-primary">Orange Commerce?</span>
            </h2>
            <p className="text-gray text-lg leading-relaxed max-w-xl">
              Since our journey began, we've focused on one thing: providing Bangladesh's customers 
              with authentic tech products at the most competitive prices with unmatched service.
            </p>
            
            <div className="space-y-4">
              {[
                "100% Original and Authentic Products",
                "Lightning Fast Nationwide Delivery",
                "Hassle-free 7-Day Return Policy",
                "Official Brand Warranty Support"
              ].map((point, i) => (
                <div key={i} className="flex items-center gap-3 group">
                  <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Check size={14} className="text-white" />
                  </div>
                  <span className="font-bold text-dark">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: ShieldCheck, title: "Authentic", desc: "Direct from brands" },
              { icon: Truck, title: "Fast Delivery", desc: "Same day in Dhaka" },
              { icon: RefreshCw, title: "Returns", desc: "Easy 7-day policy" },
              { icon: CreditCard, title: "Safe Payment", desc: "Cash or Digital" }
            ].map((card, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl shadow-xl shadow-primary/5 border border-white hover:border-primary/20 transition-all hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center text-primary mb-4">
                  <card.icon size={28} />
                </div>
                <h4 className="font-bold text-lg text-dark mb-1">{card.title}</h4>
                <p className="text-gray text-sm">{card.desc}</p>
              </div>
            ))}

            <div className="sm:col-span-2 bg-gradient-to-r from-dark to-gray-800 p-6 rounded-2xl text-white flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-primary tracking-widest mb-1 uppercase">Flexible Payment</p>
                <h4 className="font-bold text-xl">EMI Available up to 36 Months</h4>
              </div>
              <div className="bg-white/10 px-4 py-2 rounded-lg text-sm font-bold border border-white/20">
                0% Interest
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
