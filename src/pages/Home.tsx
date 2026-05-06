import { motion } from "motion/react";
import Hero from "../components/Hero";
import Showcase from "../components/Showcase";
import Features from "../components/Features";
import Testimonials from "../components/Testimonials";
import { Link } from "react-router-dom";
import { ArrowRight, ChefHat, Globe, Zap, Heart } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col gap-0">
      <Hero />
      
      {/* Quick Tool CTA Section */}
      <section className="py-24 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="glass p-12 rounded-[2.5rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-accent/5 blur-[100px] -z-10 group-hover:bg-brand-accent/10 transition-all duration-700" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <span className="text-brand-accent text-xs font-black uppercase tracking-[0.3em] mb-6 block">Ready to start?</span>
                  <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 italic tracking-tight">
                    Turn your pantry <br /> into a <span className="accent-text">Masterpiece.</span>
                  </h2>
                  <p className="text-white/50 text-lg mb-12 max-w-lg leading-relaxed">
                    Our AI doesn't just find recipes. It creates them based on your current ingredients, mood, and health goals.
                  </p>
                  
                  <div className="flex flex-wrap gap-6">
                    <Link 
                      to="/generator"
                      className="px-10 py-5 bg-brand-accent text-brand-bg rounded-2xl font-black uppercase tracking-[0.1em] text-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-3 shadow-xl shadow-brand-accent/20"
                    >
                      <ChefHat className="w-5 h-5" />
                      Generate Recipe
                    </Link>
                    <Link 
                      to="/cuisines"
                      className="px-10 py-5 bg-white/5 border border-white/10 rounded-2xl font-black uppercase tracking-[0.1em] text-sm hover:bg-white/10 transition-all flex items-center gap-3"
                    >
                      <Globe className="w-5 h-5" />
                      Browse Cuisines
                    </Link>
                  </div>
                </motion.div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: <Zap className="w-6 h-6 text-brand-accent" />, label: "Instant Results", sub: "Recipes in seconds" },
                  { icon: <Heart className="w-6 h-6 text-brand-accent" />, label: "Health First", sub: "Nutrient-dense logic" },
                  { icon: <Globe className="w-6 h-6 text-brand-accent" />, label: "Global Tastes", sub: "100+ Cuisines" },
                  { icon: <ChefHat className="w-6 h-6 text-brand-accent" />, label: "Chef Mode", sub: "Gourmet guidance" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-all"
                  >
                    <div className="mb-4">{item.icon}</div>
                    <h4 className="text-sm font-bold mb-1">{item.label}</h4>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest">{item.sub}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Showcase />
      <Features />
      <Testimonials />

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-accent/5 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 w-1/2 h-1/2 -z-10" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-12 tracking-tight italic">
              Stop Browsing. <br /> Start <span className="accent-text underline decoration-brand-accent/30 underline-offset-8">Creating.</span>
            </h2>
            <Link 
              to="/generator"
              className="inline-flex items-center gap-4 px-12 py-6 bg-white text-brand-bg rounded-3xl font-black uppercase tracking-widest text-lg hover:bg-brand-accent transition-all group"
            >
              Get Started Free
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
