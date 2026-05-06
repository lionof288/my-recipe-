import { motion } from "motion/react";

export default function Showcase() {
  const recipes = [
    {
      name: "Truffle Pasta",
      cuisine: "Italian",
      flag: "🇮🇹",
      img: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&q=80&w=800",
      delay: 0.1
    },
    {
      name: "Miso Ramen",
      cuisine: "Japanese",
      flag: "🇯🇵",
      img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=800",
      delay: 0.2
    },
    {
      name: "Street Tacos",
      cuisine: "Mexican",
      flag: "🇲🇽",
      img: "https://images.unsplash.com/photo-1565299585323-38d6b0865597?auto=format&fit=crop&q=80&w=800",
      delay: 0.3
    }
  ];

  return (
    <section id="explore" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Recipes Around The World</h2>
        <p className="text-white/40">Discover trending inspirations from our global community.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {recipes.map((r, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: r.delay }}
            whileHover={{ y: -10 }}
            className="group relative h-[450px] rounded-3xl overflow-hidden glass"
          >
            <img 
              src={r.img} 
              alt={r.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{r.flag}</span>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">{r.cuisine}</span>
              </div>
              <h3 className="text-2xl font-display font-bold mb-4">{r.name}</h3>
              
              <button className="w-full py-3 bg-white/10 hover:bg-brand-accent hover:text-brand-bg backdrop-blur-md rounded-xl text-sm font-bold opacity-0 group-hover:opacity-100 transition-all">
                View Recipe Details
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
