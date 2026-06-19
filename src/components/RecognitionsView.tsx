import { useState } from "react";
import { Award, Star, ShieldCheck, CheckSquare } from "lucide-react";
import { RECOGNITIONS } from "../data/shubhamData";
import ScrollReveal from "./ScrollReveal";

export default function RecognitionsView() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "acp", label: "ACP" },
    { id: "ips", label: "Police" },
    { id: "national", label: "National" },
  ];

  const filteredRecognitions = RECOGNITIONS.filter((r) => {
    if (selectedCategory === "all") return true;
    return r.category === selectedCategory;
  });

  return (
    <div className="bg-[#0D0D0D] py-16 text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs text-[#666] font-semibold">
            Recognitions
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black tracking-tighter text-white">
            Awards & commendations
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCategory(c.id)}
                className={`px-4 py-2 text-xs cursor-pointer border transition-all rounded-md ${
                  selectedCategory === c.id
                    ? "bg-white border-white text-black font-semibold"
                    : "border-white/5 text-[#888] bg-[#1A1A1A] hover:text-white"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredRecognitions.map((rec, idx) => (
            <ScrollReveal key={rec.id} delay={idx * 0.06}>
            <div
              className="bg-[#1A1A1A] border border-white/5 card-hover p-6 relative overflow-hidden group rounded-lg"
            >
              <div className="absolute right-4 top-4 text-white/[0.01] pointer-events-none">
                <Star className="w-16 h-16" />
              </div>

              <div className="space-y-4">
                {rec.image && (
                  <div className="w-full aspect-[16/9] overflow-hidden border border-white/5 bg-[#0D0D0D] rounded-md">
                    <img
                      src={rec.image}
                      alt={rec.title}
                      className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.02]"
                    />
                  </div>
                )}

                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2 text-white">
                    <Award className="w-4 h-4 text-[#888]" />
                    <span className="text-xs text-[#888]">
                      {rec.year}
                    </span>
                  </div>
                  {rec.citationNo && (
                    <span className="text-xs text-[#666] bg-black border border-white/5 px-2 py-0.5 font-semibold rounded">
                      {rec.citationNo}
                    </span>
                  )}
                </div>

                <h3 className="text-base font-sans font-black tracking-tight text-white">
                  {rec.title}
                </h3>
                <span className="text-sm text-[#999] block font-sans">
                  by <strong className="text-white text-sm">{rec.org}</strong>
                </span>

                <p className="text-sm text-[#999] leading-relaxed font-sans">
                  {rec.context}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-white bg-white/5 px-2.5 py-1 border border-white/10 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Verified</span>
                </div>
                {rec.hasCertificate && (
                  <span className="text-xs text-white flex items-center gap-1">
                    <CheckSquare className="w-3 h-3" />
                    <span>Filed</span>
                  </span>
                )}
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}