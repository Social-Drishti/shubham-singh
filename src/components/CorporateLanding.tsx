import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Building, CheckCircle2, Send, Clock, Users, Shield } from "lucide-react";
import { SERVICES, TESTIMONIALS, BLOG_POSTS } from "../data/shubhamData";
import { CorporateInquiry } from "../types";

const SCOPES = ["Network Security Audit", "Executive Threat Protection", "DPDP / Compliance Review", "Incident Response Planning", "Staff Cyber Hygiene Training"];

export default function CorporateLanding() {
  const navigate = useNavigate();
  const [form, setForm] = useState<CorporateInquiry>({ companyName: "", industry: "", companySize: "", contactName: "", designation: "", email: "", scope: [], concerns: "", timeline: "Within 30 Days", consent: false });
  const [submitted, setSubmitted] = useState(false);

  const toggleScope = (s: string) => {
    setForm((p) => ({ ...p, scope: p.scope.includes(s) ? p.scope.filter((x) => x !== s) : [...p.scope, s] }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.consent) return;
    setTimeout(() => setSubmitted(true), 800);
  };

  const filteredServices = SERVICES.filter((s) => ["corporate-hygiene", "cyber-awareness"].includes(s.id));
  const corpTestimonial = TESTIMONIALS.find((t) => t.category === "corporate");

  if (submitted) {
    return (
      <div className="bg-[#0D0D0D] min-h-screen flex items-center justify-center py-20">
        <div className="max-w-md mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-yellow-500/10 border border-yellow-500/20 rounded-md"><CheckCircle2 className="w-7 h-7 text-yellow-400" /></div>
          <h2 className="text-xl font-sans font-bold text-white">Inquiry received</h2>
          <p className="text-sm text-[#999] font-sans">Thank you, <strong className="text-white">{form.contactName}</strong>. Your audit request from <strong className="text-white">{form.companyName}</strong> has been queued. We'll respond within 1 business day.</p>
          <button onClick={() => setSubmitted(false)} className="text-xs text-yellow-400 hover:underline cursor-pointer">Submit another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] min-h-screen text-[#E0E0E0]">
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-semibold mb-4 rounded-md"><Building className="w-3.5 h-3.5" />For Corporates</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black text-white tracking-tighter leading-[0.9]">Secure your organization.</h1>
            <p className="text-base text-[#999] mt-4 max-w-xl font-sans leading-relaxed">Zero-trust security audits, executive threat protection, board-level risk briefings, and staff awareness training. 150+ institutions protected across fintech, startup, and PSU sectors.</p>
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-[#888]">
              <span className="flex items-center gap-1.5"><Shield className="w-4 h-4" /> 150+ Institutions</span>
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> CISO / Board Level</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> Custom Engagements</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-sans font-bold text-white mb-6">Services for your organization</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
            {filteredServices.map((s) => (
              <div key={s.id} className="p-5 bg-[#1A1A1A] border border-white/5 rounded-lg">
                <h3 className="text-sm font-sans font-bold text-white mb-2">{s.title}</h3>
                <p className="text-xs text-[#888] font-sans leading-relaxed">{s.longDesc.slice(0, 120)}...</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {corpTestimonial && (
        <section className="bg-[#0D0D0D] py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl p-5 bg-[#1A1A1A] border border-white/5 rounded-lg">
              <p className="text-xs text-[#999] italic font-sans leading-relaxed mb-3">&ldquo;{corpTestimonial.quote}&rdquo;</p>
              <div className="border-t border-white/5 pt-2"><span className="text-sm text-white font-bold block font-sans">{corpTestimonial.name}</span><span className="text-xs text-[#666]">{corpTestimonial.affiliation}</span></div>
            </div>
          </div>
        </section>
      )}

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-sans font-bold text-white mb-6">Apply for consultation</h2>
          <div className="max-w-2xl bg-[#1A1A1A] border border-white/10 p-6 sm:p-8 rounded-lg">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Company name</label>
                  <input required value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-yellow-400/50 rounded-md" placeholder="Company Pvt Ltd" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Industry</label>
                  <input required value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-yellow-400/50 rounded-md" placeholder="e.g. Fintech, BFSI, SaaS" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Contact name</label>
                  <input required value={form.contactName} onChange={(e) => setForm({ ...form, contactName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-yellow-400/50 rounded-md" placeholder="Your name" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Designation</label>
                  <input value={form.designation} onChange={(e) => setForm({ ...form, designation: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-yellow-400/50 rounded-md" placeholder="e.g. CISO, CEO" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Company size</label>
                  <select value={form.companySize} onChange={(e) => setForm({ ...form, companySize: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-400/50 rounded-md cursor-pointer">
                    <option value="">Select</option><option value="1-50">1-50</option><option value="51-200">51-200</option><option value="201-1000">201-1000</option><option value="1000+">1000+</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-yellow-400/50 rounded-md" placeholder="your@company.com" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Scope of engagement</label>
                <div className="flex flex-wrap gap-2">
                  {SCOPES.map((s) => (
                    <button key={s} type="button" onClick={() => toggleScope(s)} className={`px-3 py-1.5 text-xs border transition-all cursor-pointer rounded-md ${form.scope.includes(s) ? "bg-yellow-500 text-black border-yellow-500 font-semibold" : "bg-black text-[#888] border-white/10 hover:text-white"}`}>{s}</button>
                  ))}
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Specific concerns</label>
                <textarea rows={3} value={form.concerns} onChange={(e) => setForm({ ...form, concerns: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-yellow-400/50 rounded-md" placeholder="Tell us about your current setup, concerns, or specific compliance needs..." />
              </div>
              <div className="flex items-start gap-3 p-3 bg-black border border-white/5 rounded-md">
                <input type="checkbox" id="cc" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-1 cursor-pointer" />
                <label htmlFor="cc" className="text-xs text-[#999] font-sans">I confirm this is an official inquiry on behalf of my organization. Contact information will be stored per DPDP guidelines.</label>
              </div>
              <button type="submit" disabled={!form.consent} className="w-full py-3 bg-yellow-500 text-black text-sm font-bold hover:bg-yellow-400 transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-4 h-4" />Submit audit request</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
