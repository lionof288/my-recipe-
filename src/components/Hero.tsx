import { motion } from "motion/react";
import { Sparkles, Globe } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden flex flex-col items-center justify-center">
      {/* Background Video & Effects */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 scale-110"
        >
          <source src="https://assets.mixkit.co/videos/preview/mixkit-frying-vegetables-in-a-pan-4340-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-brand-bg/80 to-brand-bg z-10" />
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-brand-accent/10 blur-[120px] rounded-full z-20" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-brand-secondary/10 blur-[120px] rounded-full z-20" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="pt-20">
            <h1 className="text-6xl md:text-[80px] font-display font-bold leading-[0.95] tracking-tight mb-8">
              Create Recipes <br />
              <span className="accent-text">From Anything.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/50 max-w-lg mb-12 font-light leading-relaxed">
              Powered by AI. Inspired by the world. Generate unlimited recipes from Pakistani spices to Japanese ramen.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <motion.a
                href="#generate"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary glow-accent flex items-center gap-2 group"
              >
                Generate Recipe
                <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              </motion.a>
              
              <motion.a
                href="#explore"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-secondary flex items-center gap-2 backdrop-blur-sm transition-colors"
              >
                Explore Global Recipes
                <Globe className="w-5 h-5" />
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Particles Mockup (Visual Polish) */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 right-[10%] w-24 h-24 bg-gradient-to-br from-brand-accent/20 to-transparent blur-2xl rounded-full"
      />
      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/4 left-[5%] w-32 h-32 bg-gradient-to-tr from-brand-secondary/20 to-transparent blur-2xl rounded-full"
      />
    </section>
  );
}
