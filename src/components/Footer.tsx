import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 leading-tight">
            Turn Ingredients <br /> Into Experiences.
          </h2>
          <p className="text-white/40 mb-8 italic">Start cooking smarter today with Culina AI.</p>
          <motion.a
            href="#generate"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="glow-btn inline-block bg-brand-accent text-brand-bg px-10 py-4 rounded-full font-bold"
          >
            Generate Your First Recipe
          </motion.a>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 text-xs font-medium text-white/20 uppercase tracking-widest">
          <p>© 2026 CULINA AI. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
