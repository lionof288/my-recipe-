import { motion } from "motion/react";
import { Cpu, Globe2, Zap, UserCheck } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Cpu className="w-8 h-8 text-brand-accent" />,
      title: "AI-Powered Creativity",
      description: "Generates unique, flavor-balanced recipes every time based on your specific ingredients.",
      delay: 0.1
    },
    {
      icon: <Globe2 className="w-8 h-8 text-brand-secondary" />,
      title: "Global Cuisine Engine",
      description: "Access deep culinary knowledge from 100+ cultures across the globe instantly.",
      delay: 0.2
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-400" />,
      title: "Instant Results",
      description: "Go from obscure ingredients to a full gourmet recipe in less than 5 seconds.",
      delay: 0.3
    },
    {
      icon: <UserCheck className="w-8 h-8 text-blue-400" />,
      title: "Personalized Diets",
      description: "Whether you're Keto, Vegan, or High-Protein, our AI adapts to your lifestyle.",
      delay: 0.4
    }
  ];

  return (
    <section id="features" className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-4 italic">Why Culina AI?</h2>
        <p className="text-white/40">The intersection of cutting-edge technology and culinary tradition.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: f.delay }}
            whileHover={{ y: -5 }}
            className="glass p-10 group"
          >
            <div className="mb-6 p-4 bg-white/5 rounded-2xl inline-block group-hover:bg-white/10 transition-colors">
              {f.icon}
            </div>
            <h3 className="text-xl font-display font-bold mb-4">{f.title}</h3>
            <p className="text-white/40 text-sm leading-relaxed">{f.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
