import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import LoadingOrb from "./LoadingOrb";
import { useRecipes } from "../contexts/RecipeContext";
import { motion, AnimatePresence } from "motion/react";
import { useLocation } from "react-router-dom";

export default function Layout({ children }: { children: ReactNode }) {
  const { state } = useRecipes();

  const { pathname } = useLocation();

  return (
    <div className="min-h-screen bg-brand-bg text-white selection:bg-brand-accent selection:text-brand-bg relative overflow-x-hidden">
      <Header />
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <AnimatePresence>
        {state.isGenerating && <LoadingOrb />}
      </AnimatePresence>
      <div className="fixed top-0 left-0 right-0 h-screen pointer-events-none -z-10">
        <div className="absolute top-1/4 -left-1/4 w-1/2 h-1/2 bg-brand-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-brand-secondary/5 blur-[120px] rounded-full" />
      </div>
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full h-[50vh] bg-gradient-to-t from-brand-accent/5 to-transparent pointer-events-none -z-10" />
    </div>
  );
}
