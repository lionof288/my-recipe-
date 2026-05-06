import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap, Crown, Star } from 'lucide-react';

const plans = [
  {
    name: "Home Cook",
    price: "0",
    desc: "Perfect for daily culinary exploration.",
    features: [
      "5 AI Recipes per day",
      "Basic Meal Planning",
      "Standard Taste DNA",
      "Community Access"
    ],
    tier: "FreeChef",
    accent: "bg-white/5",
    text: "text-white/40"
  },
  {
    name: "Elite Chef",
    price: "29",
    desc: "For those who take gastronomy seriously.",
    features: [
      "Unlimited AI Recipes",
      "Molecular Flavor Mapping",
      "Priority Fridge Scanning",
      "Advanced Nutritional Analytics",
      "Early Access to Features",
      "No Advertisements"
    ],
    tier: "EliteChef",
    popular: true,
    accent: "bg-brand-accent/10 border-brand-accent/30",
    text: "text-brand-accent"
  }
];

export default function PricePlans() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="text-center mb-24 max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-7xl font-display font-bold tracking-tight mb-8">Choose Your <span className="text-brand-accent">Rank.</span></h1>
        <p className="text-white/40 text-lg">
          Unlock the full potential of computational gastronomy with our premium memberships.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`relative p-12 rounded-[3rem] border border-white/5 flex flex-col ${plan.accent} backdrop-blur-3xl overflow-hidden group`}
          >
            {plan.popular && (
              <div className="absolute top-8 right-8 bg-brand-accent text-black text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg shadow-brand-accent/20">
                RECOMMENDED
              </div>
            )}
            
            <div className="mb-10">
              <h3 className="text-[12px] font-black uppercase tracking-[0.4em] text-white/30 mb-8">{plan.name}</h3>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl font-display font-bold tracking-tight">${plan.price}</span>
                <span className="text-white/20 text-sm font-bold uppercase tracking-widest">/ Month</span>
              </div>
              <p className="mt-6 text-white/40 font-medium leading-relaxed italic">{plan.desc}</p>
            </div>

            <div className="space-y-5 mb-12">
              {plan.features.map((f, j) => (
                <div key={j} className="flex gap-4 items-center">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.popular ? 'bg-brand-accent text-black' : 'bg-white/10 text-white/40'}`}>
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-sm font-medium text-white/60">{f}</span>
                </div>
              ))}
            </div>

            <button className={`w-full h-16 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-3 ${plan.popular ? 'bg-brand-accent text-black hover:scale-[1.02] active:scale-[0.98]' : 'bg-white/5 border border-white/10 text-white hover:bg-white/10'}`}>
                {plan.popular ? <Crown className="w-4 h-4" /> : <Zap className="w-4 h-4" />}
                Upgrade to {plan.name}
            </button>
          </motion.div>
        ))}
      </div>

      <div className="mt-32 glass p-12 rounded-[3rem] border border-white/5 text-center">
        <h3 className="text-2xl font-display font-bold mb-4">Enterprise Grade?</h3>
        <p className="text-white/40 mb-8 max-w-xl mx-auto">For restaurants, hotels, and cloud kitchens requiring custom culinary algorithms and massive throughput.</p>
        <button className="text-[10px] font-black uppercase tracking-widest text-brand-accent border-b border-brand-accent/30 pb-1 hover:border-brand-accent transition-all">Contact Sales</button>
      </div>
    </div>
  );
}
