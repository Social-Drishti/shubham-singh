import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Shield, Scale, Building, Newspaper, PhoneCall, ArrowRight, Users } from "lucide-react";
import { SERVICES, TESTIMONIALS } from "../data/shubhamData";
import ScrollReveal from "./ScrollReveal";

const AUDIENCES = [
  {
    id: "police",
    title: "Police & Govt",
    desc: "Advanced command courses, cyber forensics training, and certified investigation modules for state police units and law enforcement academies.",
    icon: Shield,
    color: "text-accent",
    serviceIds: ["cyber-awareness", "deepfake-synthetic", "evidence-briefing"],
    stats: "12+ police units trained across Maharashtra, Goa, UP, Assam"
  },
  {
    id: "legal",
    title: "Legal Professionals",
    desc: "Evidence admissibility briefs, Section 63 BSA compliance guidance, and electronic evidence certification for prosecutors and defense counsel.",
    icon: Scale,
    color: "text-blue-400",
    serviceIds: ["evidence-briefing", "deepfake-synthetic"],
    stats: "Trained prosecutors at NLU Delhi, UP Police Academy"
  },
  {
    id: "corporate",
    title: "Corporates",
    desc: "Zero-trust security audits, executive threat protection, board-level cyber risk briefings, and staff awareness training.",
    icon: Building,
    color: "text-yellow-400",
    serviceIds: ["corporate-hygiene", "cyber-awareness"],
    stats: "150+ institutions protected across fintech, startup, and PSU sectors"
  },
  {
    id: "media",
    title: "Media & Press",
    desc: "Expert commentary on deepfakes, cyber crime trends, digital evidence law, and technology-facilitated crimes.",
    icon: Newspaper,
    color: "text-purple-400",
    serviceIds: ["deepfake-synthetic"],
    stats: "Featured in The Hindu, Mint, The Wire"
  },
];

export default function ServicesView() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#0D0D0D] py-16 text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs text-accent font-semibold">Who I Help</span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black tracking-tighter text-white mt-2 leading-none">
            Pick your path
          </h2>
          <p className="text-sm text-[#777] mt-3 max-w-lg mx-auto font-sans">
            I work with different audiences. Choose who you are to see exactly how I can help.
          </p>
        </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {AUDIENCES.map((aud, idx) => {
            const Icon = aud.icon;
            const audServices = SERVICES.filter((s) => aud.serviceIds.includes(s.id));
            const audTestimonials = TESTIMONIALS.filter(
              (t) => aud.id === "police" ? t.category === "police" :
                     aud.id === "legal" ? t.category === "academic" :
                     aud.id === "corporate" ? t.category === "corporate" :
                     false
            );

            return (
              <ScrollReveal key={aud.id} delay={idx * 0.06}>
              <motion.div
                className="group bg-[#1A1A1A] border border-white/5 card-hover p-6 flex flex-col rounded-lg"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 bg-black border border-white/5 rounded-md">
                    <Icon className={`w-5 h-5 ${aud.color}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-sans font-bold text-white">{aud.title}</h3>
                    <span className="text-xs text-[#666]">{aud.stats}</span>
                  </div>
                </div>

                <p className="text-xs text-[#888] font-sans leading-relaxed mb-5 flex-1">{aud.desc}</p>

                <div className="space-y-2 mb-5">
                  {audServices.map((s) => (
                    <div key={s.id} className="flex items-center gap-2 p-2.5 bg-black border border-white/5 rounded-md">
                      <ArrowRight className="w-3 h-3 text-accent shrink-0" />
                      <span className="text-xs text-[#aaa] font-sans">{s.title}</span>
                    </div>
                  ))}
                </div>

                {audTestimonials.length > 0 && (
                  <div className="mb-5 p-3 bg-black/40 border border-white/5 rounded-md">
                    <div className="flex items-center gap-1.5 text-xs text-[#666] mb-1.5">
                      <Users className="w-3 h-3" />
                      <span>What they say</span>
                    </div>
                    <p className="text-xs text-[#999] italic font-sans leading-relaxed">&ldquo;{audTestimonials[0].quote.slice(0, 100)}&hellip;&rdquo;</p>
                  </div>
                )}

                <button
                  onClick={() => navigate(`/${aud.id}`)}
                  className="w-full py-3 bg-accent text-black text-xs font-bold hover:bg-accent-dark transition-all cursor-pointer flex items-center justify-center gap-1.5 rounded-md"
                >
                  Apply for consultation
                  <ArrowRight className="w-3 h-3" />
                </button>
              </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block p-6 bg-[#1A1A1A] border border-white/5 max-w-lg rounded-lg">
            <div className="flex items-center gap-2 text-white mb-2 justify-center">
              <PhoneCall className="w-4 h-4 text-red-400" />
              <span className="text-sm font-sans font-bold">Not sure which path fits?</span>
            </div>
            <p className="text-xs text-[#888] font-sans mb-4">
              If you&apos;re a cyber crime victim or need urgent help, go to the helpline instead.
            </p>
            <button
              onClick={() => navigate("/helpline")}
              className="px-5 py-2.5 bg-red-500/10 text-red-300 text-xs font-bold border border-red-500/20 hover:bg-red-500/20 transition-all cursor-pointer rounded-md"
            >
              Go to Helpline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
