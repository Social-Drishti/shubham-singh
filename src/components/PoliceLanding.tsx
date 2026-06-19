import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Shield, CheckCircle2, Clock, Users, MapPin, Send, ArrowRight, Award } from "lucide-react";
import { SERVICES, TESTIMONIALS, RECOGNITIONS, BLOG_POSTS, MILESTONES } from "../data/shubhamData";
import { PoliceInquiry } from "../types";
import ScrollReveal from "./ScrollReveal";

const TOPICS = ["Cyber Awareness Training", "Deepfake Detection", "UPI Fraud Investigation", "OSINT Techniques", "Evidence Law & BSA Compliance"];

export default function PoliceLanding() {
  const navigate = useNavigate();
  const [form, setForm] = useState<PoliceInquiry>({ unitName: "", officerName: "", designation: "", state: "", officerCount: "", topics: [], timeline: "Within 30 Days", message: "", consent: false });
  const [submitted, setSubmitted] = useState(false);

  const toggleTopic = (t: string) => {
    setForm((p) => ({ ...p, topics: p.topics.includes(t) ? p.topics.filter((x) => x !== t) : [...p.topics, t] }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.consent || form.topics.length === 0) return;
    setTimeout(() => setSubmitted(true), 800);
  };

  const filteredServices = SERVICES.filter((s) => ["cyber-awareness", "deepfake-synthetic", "evidence-briefing"].includes(s.id));
  const filteredTestimonials = TESTIMONIALS.filter((t) => t.category === "police");
  const filteredRecognitions = RECOGNITIONS.filter((r) => ["ips", "acp"].includes(r.category));
  const filteredArticles = BLOG_POSTS.filter((a) => ["deepfake-forensics", "upi-fraud-trace", "osint-evidence"].includes(a.id));

  if (submitted) {
    return (
      <div className="bg-[#0D0D0D] min-h-screen flex items-center justify-center py-20">
        <div className="max-w-md mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-accent/10 border border-accent/20 rounded-md"><CheckCircle2 className="w-7 h-7 text-accent" /></div>
          <h2 className="text-xl font-sans font-bold text-white">Request forwarded</h2>
          <p className="text-sm text-[#999] font-sans">Your training request from <strong className="text-white">{form.unitName}</strong> has been queued. A coordinator will reach out within 1 business day.</p>
          <button onClick={() => setSubmitted(false)} className="text-xs text-accent hover:underline cursor-pointer">Submit another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] min-h-screen text-[#E0E0E0]">
      <section className="relative overflow-hidden bg-[#0D0D0D] py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-xs font-semibold mb-4 rounded-md"><Shield className="w-3.5 h-3.5" />For Police &amp; Government</div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black text-white tracking-tighter leading-[0.9]">Need to train your cyber cell?</h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
            <p className="text-base text-[#999] mt-4 max-w-xl font-sans leading-relaxed">I design and deliver advanced command courses for state police units — from deepfake forensics and UPI tracing to evidence admissibility under BNS and IT Act. 12+ units trained across Maharashtra, Goa, UP, and Assam.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-[#888]">
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> 12+ Police Units</span>
              <span className="flex items-center gap-1.5"><Award className="w-4 h-4" /> DGP / ACP Commendations</span>
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Pan-India Delivery</span>
            </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <h2 className="text-xl font-sans font-bold text-white mb-6">Training modules available</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {filteredServices.map((s, idx) => (
              <ScrollReveal key={s.id} delay={idx * 0.06}>
              <div className="p-5 bg-[#1A1A1A] border border-white/5 card-hover rounded-lg">
                <h3 className="text-sm font-sans font-bold text-white mb-2">{s.title}</h3>
                <p className="text-xs text-[#888] font-sans leading-relaxed mb-3">{s.shortDesc}</p>
                <div className="flex items-center gap-2 text-xs text-[#666]"><Clock className="w-3 h-3" />{s.duration}</div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {filteredTestimonials.length > 0 && (
        <section className="bg-[#0D0D0D] py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
            <h2 className="text-xl font-sans font-bold text-white mb-6">From law enforcement peers</h2>
            </ScrollReveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-4xl">
              {filteredTestimonials.map((t, idx) => (
                <ScrollReveal key={t.id} delay={idx * 0.06}>
                <div className="p-5 bg-[#1A1A1A] border border-white/5 rounded-lg">
                  <p className="text-xs text-[#999] italic font-sans leading-relaxed mb-3">&ldquo;{t.quote}&rdquo;</p>
                  <div className="border-t border-white/5 pt-2"><span className="text-sm text-white font-bold block font-sans">{t.name}</span><span className="text-xs text-[#666]">{t.affiliation}</span></div>
                </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <h2 className="text-xl font-sans font-bold text-white mb-6">Apply for consultation</h2>
          </ScrollReveal>
          <ScrollReveal>
          <div className="max-w-2xl bg-[#1A1A1A] border border-white/10 p-6 sm:p-8 rounded-lg">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Police unit / academy name</label>
                  <input required value={form.unitName} onChange={(e) => setForm({ ...form, unitName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="e.g. Maharashtra Police Cyber Cell" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">State</label>
                  <input required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="e.g. Maharashtra" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Officer name</label>
                  <input required value={form.officerName} onChange={(e) => setForm({ ...form, officerName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Inspector name" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Designation</label>
                  <input required value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="e.g. Assistant Commissioner" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Number of officers</label>
                  <input required value={form.officerCount} onChange={(e) => setForm({ ...form, officerCount: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="e.g. 30" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Timeline</label>
                  <select value={form.timeline} onChange={(e) => setForm({ ...form, timeline: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-accent/50 rounded-md cursor-pointer">
                    <option>Within 30 Days</option><option>Within 60 Days</option><option>Flexible Schedule</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Topics of interest</label>
                <div className="flex flex-wrap gap-2">
                  {TOPICS.map((t) => (
                    <button key={t} type="button" onClick={() => toggleTopic(t)} className={`px-3 py-1.5 text-xs border transition-all cursor-pointer rounded-md ${form.topics.includes(t) ? "bg-accent text-black border-accent font-semibold" : "bg-black text-[#888] border-white/10 hover:text-white"}`}>{t}</button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Additional context</label>
                <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Specific requirements, preferred dates, etc." />
              </div>
              <div className="flex items-start gap-3 p-3 bg-black border border-white/5 rounded-md">
                <input type="checkbox" id="pc" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-1 cursor-pointer" />
                <label htmlFor="pc" className="text-xs text-[#999] font-sans">I confirm this is an official request from a law enforcement or government agency.</label>
              </div>
              <button type="submit" disabled={!form.consent || form.topics.length === 0} className="w-full py-3 bg-accent text-black text-sm font-bold hover:bg-accent-dark transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-4 h-4" />Submit training request</button>
            </form>
          </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-xl font-sans font-bold text-white">Relevant articles</h2>
            <button onClick={() => navigate("/articles")} className="text-xs text-accent hover:underline cursor-pointer">View all</button>
          </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {filteredArticles.map((a, idx) => (
              <ScrollReveal key={a.id} delay={idx * 0.06}>
              <div onClick={() => navigate("/articles/" + a.id)} className="p-4 bg-[#1A1A1A] border border-white/5 hover:border-accent/20 transition-all cursor-pointer rounded-lg">
                <div className="flex items-center gap-2 text-xs text-[#666] mb-2"><span className="bg-white/5 px-1.5 py-0.5 rounded">{a.category}</span><span>{a.readTime}</span></div>
                <h3 className="text-sm font-sans font-bold text-white leading-tight line-clamp-2">{a.title}</h3>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
