import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, MapPin, ShieldCheck } from "lucide-react";
import { MILESTONES } from "../data/shubhamData";
import ScrollReveal from "./ScrollReveal";

export default function AboutView() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [focusedMilestone, setFocusedMilestone] = useState<string | null>(null);

  const categories = [
    { id: "all", label: "All" },
    { id: "origin", label: "Origins" },
    { id: "training", label: "Training" },
    { id: "forensics", label: "Forensics" },
    { id: "campaign", label: "Campaigns" },
    { id: "national", label: "National" },
  ];

  const filteredMilestones = MILESTONES.filter((m) => {
    if (activeCategory === "all") return true;
    return m.category === activeCategory;
  });

  return (
    <div className="bg-[#0D0D0D] text-[#E0E0E0] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <span className="text-xs text-[#666] font-semibold">
              Background
            </span>
            <h2 className="text-4xl sm:text-5xl font-sans font-black tracking-tighter text-white leading-none">
              Shubham Ajit Singh
            </h2>
            <p className="text-base text-[#999] font-sans leading-relaxed border-l border-white/20 pl-4">
              &ldquo;I bridge complex network forensics with standard legal admissibility to secure digital evidence in Indian courts.&rdquo;
            </p>
            <div className="flex items-center gap-2 text-xs text-[#666]">
              <ShieldCheck className="w-3.5 h-3.5 text-white" />
              <span>BCA Computer Science &bull; BA LLB Litigation</span>
            </div>
          </div>
          <div className="aspect-[4/5] overflow-hidden border border-white/10 bg-black rounded-lg">
            <img
              src="/about--profile-photo--aboutme--002.webp"
              alt="Shubham Ajit Singh"
              className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
            />
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mb-20">
          {["001", "008", "015", "020", "025", "028", "030", "033"].map((num, i) => (
            <div key={i} className="aspect-square overflow-hidden border border-white/5 rounded-md">
              <img
                src={`/about--future-shift-labs--homepage--${num}.jpg`}
                alt=""
                className="w-full h-full object-cover transition-all duration-500 hover:scale-105"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
              />
            </div>
          ))}
        </div>
        </ScrollReveal>

        <div className="border-t border-white/5 pt-16">
          <ScrollReveal>
          <div className="text-center space-y-4 mb-12">
            <h3 className="text-3xl sm:text-4xl font-sans font-black tracking-tighter text-white">
              Timeline (2017 - 2025)
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  className={`px-4 py-2 text-xs cursor-pointer border transition-all rounded-md ${
                    activeCategory === c.id
                      ? "bg-white text-black font-semibold border-white"
                      : "border-white/5 text-[#888] bg-[#1A1A1A] hover:text-white"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
          </ScrollReveal>

          <div className="relative max-w-4xl mx-auto pl-4 sm:pl-0">
            <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-px bg-white/10 -translate-x-1/2 hidden sm:block" />
            <div className="absolute left-6 top-4 bottom-4 w-px bg-white/10 sm:hidden" />

            <div className="space-y-10 sm:space-y-12">
              <AnimatePresence mode="popLayout">
                {filteredMilestones.map((m, index) => {
                  const isEven = index % 2 === 0;
                  const isFocused = focusedMilestone === m.year;

                  return (
                    <motion.div
                      key={m.year}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className={`relative flex flex-col sm:flex-row items-stretch sm:justify-between ${
                        isEven ? "" : "sm:flex-row-reverse"
                      }`}
                    >
                      <div className="w-full sm:w-[45%] pl-8 sm:pl-0">
                        <div
                          onMouseEnter={() => setFocusedMilestone(m.year)}
                          onMouseLeave={() => setFocusedMilestone(null)}
                          onClick={() => setFocusedMilestone(isFocused ? null : m.year)}
                          className={`p-6 bg-[#1A1A1A] border transition-all duration-300 cursor-pointer rounded-lg ${
                            isFocused
                              ? "border-white shadow-xl scale-[1.01]"
                              : "border-white/5 hover:border-white/20"
                          }`}
                        >
                          <div className="flex items-center justify-between border-b border-white/5 pb-2 mb-3">
                            <span className="text-xl font-black text-white">{m.year}</span>
                            <span className="text-xs text-[#666]">{m.category}</span>
                          </div>
                          <h4 className="text-sm sm:text-base font-sans font-black tracking-tight text-white mb-2">{m.title}</h4>
                          <p className="text-sm text-[#999] leading-relaxed font-sans">{m.description}</p>

                          {isFocused && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              className="mt-4 pt-4 border-t border-white/5"
                            >
                              <div className="flex items-center gap-1.5 text-white bg-white/5 p-2 border border-white/5 inline-flex rounded-md">
                                <MapPin className="w-3.5 h-3.5 text-white" />
                                <span className="text-xs font-semibold">{m.location || "Mumbai, India"}</span>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </div>

                      <div className="absolute left-6 sm:left-1/2 w-8 h-8 bg-[#0D0D0D] border border-white/20 -translate-x-[15px] sm:-translate-x-4 flex items-center justify-center text-white z-20 rounded-full">
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <div className="hidden sm:block w-[45%]" />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
