import { motion } from "motion/react";
import { useAuth } from "../contexts/AuthContext";
import { LogOut, User as UserIcon } from "lucide-react";

export default function Header() {
  const { user, login, logout } = useAuth();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="w-8 h-8 bg-brand-accent rounded-lg flex items-center justify-center font-bold text-black text-sm">
            AI
          </div>
          <span className="font-display text-xl font-bold tracking-tight uppercase">CUISINE<span className="text-brand-accent">.</span></span>
        </motion.div>
        
        <nav className="hidden md:flex items-center gap-8">
          {["Kitchen", "Explorer", "Community", "Saved"].map((item, i) => (
            <motion.a
              key={item}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              href={`#${item.toLowerCase()}`}
              className="text-[13px] font-medium text-white/60 hover:text-brand-accent transition-colors uppercase tracking-[1px]"
            >
              {item}
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-4"
            >
              <div className="hidden sm:block text-right">
                <p className="text-xs font-bold text-white/80">{user.displayName}</p>
                <button 
                  onClick={logout}
                  className="text-[10px] text-white/40 hover:text-brand-accent transition-colors uppercase tracking-widest font-bold"
                >
                  Sign Out
                </button>
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 overflow-hidden bg-white/5">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || ""} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <UserIcon className="w-5 h-5 text-white/20" />
                  </div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={login}
              className="btn-secondary"
            >
              Login
            </motion.button>
          )}
        </div>
      </div>
    </header>
  );
}
