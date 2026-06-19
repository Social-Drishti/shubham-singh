import { useState } from "react";
import { motion } from "motion/react";
import { Download, CheckCircle2, ShieldCheck } from "lucide-react";
import { LEAD_MAGNETS } from "../data/shubhamData";

export default function LeadMagnetCard() {
  const [email, setEmail] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleDownload = (id: string) => {
    if (!email.trim() || !email.includes("@")) return;
    setSelectedId(id);
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  return (
    <section className="bg-[#0D0D0D] py-16 sm:py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs text-accent font-semibold">Free resources</span>
          <h2 className="text-3xl sm:text-4xl font-sans font-black tracking-tighter text-white leading-none mt-2">
            Stay ahead of threats
          </h2>
          <p className="text-sm text-[#777] mt-3 max-w-md mx-auto font-sans">
            Practical guides used by police, legal professionals, and everyday users.
            Drop your email and download what you need.
          </p>
        </div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto p-8 bg-[#1A1A1A] border border-accent/20 text-center space-y-4 rounded-lg"
          >
            <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 border border-accent/20 rounded-md">
              <CheckCircle2 className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-lg font-sans font-bold text-white">Check your inbox</h3>
            <p className="text-sm text-[#999] font-sans">Your download link has been sent to <strong className="text-white">{email}</strong>. Stay safe out there.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {LEAD_MAGNETS.map((item) => (
              <div
                key={item.id}
                className={`p-6 bg-[#1A1A1A] border transition-all flex flex-col justify-between rounded-lg ${
                  selectedId === item.id
                    ? "border-accent/30 bg-accent/5"
                    : "border-white/5 card-hover"
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-xs text-accent font-semibold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {item.type}
                  </div>
                  <h3 className="text-sm font-sans font-bold text-white leading-tight">{item.title}</h3>
                  <p className="text-xs text-[#777] font-sans leading-relaxed">{item.description}</p>
                </div>
                <div className="mt-5 space-y-3">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={selectedId === item.id ? email : ""}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setSelectedId(item.id);
                    }}
                    className="w-full bg-black border border-white/10 px-3 py-2.5 text-xs text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 transition-colors rounded-md"
                  />
                  <button
                    onClick={() => handleDownload(item.id)}
                    disabled={!email.trim() || !email.includes("@")}
                    className="w-full py-2.5 text-xs font-bold bg-accent text-black hover:bg-accent-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 cursor-pointer rounded-md"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download free
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
