import { useState } from "react";
import { motion } from "motion/react";
import Testimonials from "./Testimonials";
import LegalModal from "./LegalModal";
import { Link } from "react-router-dom";

export default function Footer() {
  const [legalModal, setLegalModal] = useState<{ isOpen: boolean; type: "privacy" | "terms" }>({
    isOpen: false,
    type: "privacy"
  });

  const openModal = (type: "privacy" | "terms") => {
    setLegalModal({ isOpen: true, type });
  };

  return (
    <footer className="py-20 border-t border-white/5 relative bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight italic tracking-tight">
            Turn Ingredients <br /> Into <span className="accent-text underline decoration-brand-accent/20 underline-offset-8">Experiences.</span>
          </h2>
          <p className="text-white/40 mb-12 text-lg italic">Start cooking smarter today with Culina AI.</p>
          <Link
            to="/generator"
            className="glow-btn inline-block bg-brand-accent text-brand-bg px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 active:scale-95 transition-all shadow-xl shadow-brand-accent/20"
          >
            Generate Your First Recipe
          </Link>
        </motion.div>

        <div className="mb-32">
          <Testimonials />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 border-t border-white/5 pt-20 mb-20">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-8 group">
              <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center font-bold text-black text-sm transition-transform group-hover:rotate-12">AI</div>
              <span className="font-display text-xl font-bold tracking-tight uppercase">CULINA<span className="text-brand-accent">.</span></span>
            </Link>
            <p className="text-white/30 text-sm leading-relaxed max-w-sm mb-8">
              Architecting the next generation of culinary tradition through neural precision and global flavor mapping.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-6">Explore</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/40">
               <li><Link to="/generator" className="hover:text-brand-accent transition-colors">Generator</Link></li>
               <li><Link to="/library" className="hover:text-brand-accent transition-colors">Vault</Link></li>
               <li><Link to="/cuisines" className="hover:text-brand-accent transition-colors">Global Taste</Link></li>
               <li><Link to="/premium" className="hover:text-brand-accent transition-colors">Premium</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20 mb-6">Company</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/40">
               <li><Link to="/about" className="hover:text-brand-accent transition-colors">About AI</Link></li>
               <li><Link to="/blog" className="hover:text-brand-accent transition-colors">Transmission</Link></li>
               <li><Link to="/contact" className="hover:text-brand-accent transition-colors">Contact</Link></li>
               <li><Link to="/settings" className="hover:text-brand-accent transition-colors">Settings</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 text-[9px] font-black uppercase tracking-[0.2em] text-white/20">
          <p>© 2026 CULINA AI. DESIGNED BY ARSLAN RAMZAN.</p>
          <div className="flex gap-8 mt-6 md:mt-0 items-center">
            <button onClick={() => openModal("privacy")} className="hover:text-white transition-colors cursor-pointer">Privacy</button>
            <button onClick={() => openModal("terms")} className="hover:text-white transition-colors cursor-pointer">Terms</button>
            <a href="mailto:arslanramzan.co@gmail.com" className="hover:text-white border-l border-white/10 pl-8 transition-colors">Email</a>
            <a href="https://wa.me/923191436401" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>

      <LegalModal 
        isOpen={legalModal.isOpen} 
        type={legalModal.type} 
        onClose={() => setLegalModal(prev => ({ ...prev, isOpen: false }))} 
      />
    </footer>
  );
}
