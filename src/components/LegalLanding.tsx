import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Scale, CheckCircle2, Send, Clock, BookOpen } from "lucide-react";
import { SERVICES, TESTIMONIALS, BLOG_POSTS } from "../data/shubhamData";
import { LegalInquiry } from "../types";

const EVIDENCE_TYPES = ["Digital Records / Electronic Documents", "Social Media Evidence", "Deepfake / Synthetic Media", "Server Logs & Network Data", "Other"];

export default function LegalLanding() {
  const navigate = useNavigate();
  const [form, setForm] = useState<LegalInquiry>({ name: "", email: "", organization: "", caseType: "", evidenceType: "", courtForum: "", description: "", timeline: "Within 30 Days", consent: false });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.consent) return;
    setTimeout(() => setSubmitted(true), 800);
  };

  const filteredServices = SERVICES.filter((s) => ["evidence-briefing", "deepfake-synthetic"].includes(s.id));
  const filteredTestimonials = TESTIMONIALS.filter((t) => t.category === "academic");
  const filteredArticles = BLOG_POSTS.filter((a) => ["digital-evidence-bns", "synthetic-media-law", "dpdp-forensics"].includes(a.id));

  if (submitted) {
    return (
      <div className="bg-[#0D0D0D] min-h-screen flex items-center justify-center py-20">
        <div className="max-w-md mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-blue-500/10 border border-blue-500/20 rounded-md"><CheckCircle2 className="w-7 h-7 text-blue-400" /></div>
          <h2 className="text-xl font-sans font-bold text-white">Briefing request submitted</h2>
          <p className="text-sm text-[#999] font-sans">Your request has been queued. Shubham's office will review and respond within 1 business day.</p>
          <button onClick={() => setSubmitted(false)} className="text-xs text-blue-400 hover:underline cursor-pointer">Submit another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] min-h-screen text-[#E0E0E0]">
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4 rounded-md"><Scale className="w-3.5 h-3.5" />For Legal Professionals</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black text-white tracking-tighter leading-[0.9]">Preparing digital evidence for court?</h1>
            <p className="text-base text-[#999] mt-4 max-w-xl font-sans leading-relaxed">I help prosecutors, defense counsel, and judicial officers navigate electronic evidence admissibility under Section 63 BSA, IT Act, and Bhartiya Nyaya Sanhita. Dual qualifications in computer science and litigation.</p>
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-[#888]">
              <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> BCA + BA LLB</span>
              <span className="flex items-center gap-1.5"><Scale className="w-4 h-4" /> Evidence Law Specialist</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 7+ Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-sans font-bold text-white mb-6">How I can assist</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
            {filteredServices.map((s) => (
              <div key={s.id} className="p-5 bg-[#1A1A1A] border border-white/5 rounded-lg">
                <h3 className="text-sm font-sans font-bold text-white mb-2">{s.title}</h3>
                <p className="text-xs text-[#888] font-sans leading-relaxed">{s.shortDesc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-sans font-bold text-white mb-6">Apply for consultation</h2>
          <div className="max-w-2xl bg-[#1A1A1A] border border-white/10 p-6 sm:p-8 rounded-lg">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Full name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-blue-400/50 rounded-md" placeholder="Your name" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-blue-400/50 rounded-md" placeholder="name@court.gov.in" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Organization / chamber</label>
                <input required value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-blue-400/50 rounded-md" placeholder="e.g. Delhi High Court, XYZ Law Chambers" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Case type</label>
                  <input value={form.caseType} onChange={(e) => setForm({ ...form, caseType: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-blue-400/50 rounded-md" placeholder="e.g. Criminal Appeal, Cyber Fraud" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Court / forum</label>
                  <input value={form.courtForum} onChange={(e) => setForm({ ...form, courtForum: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-blue-400/50 rounded-md" placeholder="e.g. Sessions Court, Mumbai" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Evidence type</label>
                <select value={form.evidenceType} onChange={(e) => setForm({ ...form, evidenceType: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-blue-400/50 rounded-md cursor-pointer">
                  <option value="">Select evidence type</option>
                  {EVIDENCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Description of assistance needed</label>
                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-blue-400/50 rounded-md" placeholder="Brief context, specific questions, timeline of the case..." />
              </div>
              <div className="flex items-start gap-3 p-3 bg-black border border-white/5 rounded-md">
                <input type="checkbox" id="lc" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-1 cursor-pointer" />
                <label htmlFor="lc" className="text-xs text-[#999] font-sans">I understand this is for briefing purposes and does not constitute a client-lawyer relationship.</label>
              </div>
              <button type="submit" disabled={!form.consent} className="w-full py-3 bg-blue-500 text-black text-sm font-bold hover:bg-blue-400 transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-4 h-4" />Submit briefing request</button>
            </form>
          </div>
        </div>
      </section>

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-xl font-sans font-bold text-white">Legal articles</h2>
            <button onClick={() => navigate("/articles")} className="text-xs text-blue-400 hover:underline cursor-pointer">View all</button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl">
            {filteredArticles.map((a) => (
              <div key={a.id} onClick={() => navigate("/articles/" + a.id)} className="p-4 bg-[#1A1A1A] border border-white/5 hover:border-blue-400/20 transition-all cursor-pointer rounded-lg">
                <div className="flex items-center gap-2 text-xs text-[#666] mb-2"><span className="bg-white/5 px-1.5 py-0.5 rounded">{a.category}</span><span>{a.readTime}</span></div>
                <h3 className="text-sm font-sans font-bold text-white leading-tight line-clamp-2">{a.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
