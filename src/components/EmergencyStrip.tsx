import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { PhoneCall, ArrowRight, BookOpen } from "lucide-react";

const ITEMS = [
  {
    icon: PhoneCall,
    title: "Got scammed or hacked?",
    desc: "Immediate steps — what to do right now.",
    color: "text-red-400",
    path: "/helpline"
  },
  {
    icon: BookOpen,
    title: "Know the latest scams",
    desc: "Digital arrest, UPI fraud, deepfake extortion.",
    color: "text-accent",
    path: "/articles"
  },
  {
    icon: ArrowRight,
    title: "Not sure where to start?",
    desc: "Tell me who you are and I'll guide you.",
    color: "text-yellow-400",
    path: "/services"
  }
];

export default function EmergencyStrip() {
  const navigate = useNavigate();

  return (
    <section className="bg-[#0D0D0D] py-10 sm:py-12 -mt-px">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                onClick={() => navigate(item.path)}
                className="group flex items-start gap-4 p-5 bg-[#1A1A1A] border border-white/5 card-hover hover:bg-accent/5 text-left cursor-pointer rounded-lg"
              >
                <div className="p-2.5 bg-black border border-white/5 shrink-0 rounded-md">
                  <Icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div className="space-y-1 min-w-0">
                  <h3 className="text-sm font-sans font-bold text-white leading-tight group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#777] font-sans leading-relaxed">{item.desc}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#555] group-hover:text-accent shrink-0 mt-1 transition-colors" />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
