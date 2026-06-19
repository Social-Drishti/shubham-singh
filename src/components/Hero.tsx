import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Shield, Building, Scale, Newspaper, PhoneCall } from "lucide-react";

const PATHWAYS = [
  { tab: "police", label: "Police & Govt", icon: Shield, color: "text-accent", border: "border-accent/20 hover:border-accent/40" },
  { tab: "legal", label: "Legal Professionals", icon: Scale, color: "text-blue-400", border: "border-blue-400/20 hover:border-blue-400/40" },
  { tab: "corporate", label: "Corporate", icon: Building, color: "text-yellow-400", border: "border-yellow-400/20 hover:border-yellow-400/40" },
  { tab: "media", label: "Media & Press", icon: Newspaper, color: "text-purple-400", border: "border-purple-400/20 hover:border-purple-400/40" },
  { tab: "helpline", label: "Public Helpline", icon: PhoneCall, color: "text-red-400", border: "border-red-400/20 hover:border-red-400/40" },
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden min-h-[85vh] flex items-center">
      <div className="absolute inset-0 z-0">
        <img
          src="/homepage--hero--official-site--001.jpg"
          alt=""
          className="w-full h-full object-cover"
          style={{ objectPosition: "right center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20 pb-16">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-sans font-black text-white tracking-tighter leading-[0.85]">
              Cyber crime
              <br />
              <span className="text-gradient-accent animate-pulse-glow inline-block">stops here</span>
            </h1>

            <p className="text-sm text-[#999] max-w-md font-sans leading-relaxed mt-4">
              Police training &middot; Digital evidence &middot; Corporate security
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-wrap gap-2 mt-8"
          >
            {PATHWAYS.map((p, idx) => {
              const Icon = p.icon;
              return (
                <motion.button
                  key={p.tab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 + idx * 0.05 }}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate(`/${p.tab}`)}
                  className={`flex items-center gap-2 px-4 py-2.5 glass border ${p.border} transition-all duration-300 cursor-pointer rounded-lg`}
                >
                  <Icon className={`w-4 h-4 ${p.color}`} />
                  <span className="text-xs font-sans font-bold text-white whitespace-nowrap">{p.label}</span>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
