import { motion, AnimatePresence } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { LogOut, User as UserIcon, Crown, Menu, X, Heart } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

export default function Header() {
  const { user, login } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Generator", path: "/generator" },
    { label: "Vault", path: "/library" },
    { label: "Cuisines", path: "/cuisines" },
    { label: "Favorites", path: "/favorites", requiresAuth: true },
    { label: "Blog", path: "/blog" },
    { label: "About AI", path: "/about" },
  ];

  const visibleNavItems = navItems.filter(item => !item.requiresAuth || user);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center font-bold text-black text-sm shadow-lg shadow-brand-accent/20">
            AI
          </div>
          <span className="font-display text-xl font-bold tracking-tight uppercase">CULINA<span className="text-brand-accent">.</span></span>
        </Link>
        
        <nav className="hidden lg:flex items-center gap-8">
          {visibleNavItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-[11px] font-black uppercase tracking-[0.15em] transition-all relative py-2 ${
                location.pathname === item.path ? "text-brand-accent" : "text-white/40 hover:text-white"
              }`}
            >
              {item.label}
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="activeTab"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-accent rounded-full"
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/premium" className={`hidden sm:flex items-center gap-2 px-4 py-1.5 rounded-full border transition-all text-[10px] font-black uppercase tracking-widest ${location.pathname === '/premium' ? 'bg-brand-accent text-black border-brand-accent' : 'bg-brand-accent/10 border-brand-accent/20 text-brand-accent hover:bg-brand-accent hover:text-black'}`}>
            <Crown className="w-3 h-3" />
            Pricing
          </Link>
          
          {user ? (
            <div className="flex items-center gap-2">
              <Link to="/favorites" className={`p-2 rounded-full transition-all ${location.pathname === '/favorites' ? 'text-brand-accent bg-brand-accent/10' : 'text-white/40 hover:text-white hover:bg-white/5'}`}>
                <Heart className={`w-5 h-5 ${location.pathname === '/favorites' ? 'fill-brand-accent' : ''}`} />
              </Link>
              <Link to="/dashboard" className={`flex items-center gap-4 p-1 rounded-full transition-all ${location.pathname === '/dashboard' ? 'bg-white/10 ring-1 ring-white/20' : 'hover:bg-white/5'}`}>
                <div className="w-8 h-8 rounded-full border border-white/10 overflow-hidden bg-white/5">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt={user.displayName || ""} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <UserIcon className="w-4 h-4 text-white/20" />
                    </div>
                  )}
                </div>
              </Link>
            </div>
          ) : (
            <Link to="/auth" className="btn-secondary text-[10px] py-2 px-6">Login</Link>
          )}

          <button 
            className="lg:hidden p-2 text-white/40 hover:text-white transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-bg border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {visibleNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-bold uppercase tracking-widest ${
                    location.pathname === item.path ? "text-brand-accent" : "text-white/40"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                  to="/premium"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-bold uppercase tracking-widest text-brand-accent flex items-center gap-2"
                >
                  <Crown className="w-4 h-4" /> Pricing
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
