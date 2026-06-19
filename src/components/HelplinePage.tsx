import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { PhoneCall, CheckCircle2, Send, AlertTriangle, ShieldAlert, Smartphone, Banknote, PhoneOff, MailWarning, Download, ExternalLink } from "lucide-react";
import { THREAT_ALERTS, SAFETY_TIPS, LEAD_MAGNETS, BLOG_POSTS } from "../data/shubhamData";
import { HelplineInquiry } from "../types";
import ScrollReveal from "./ScrollReveal";

const ISSUE_TYPES = ["Digital Arrest Scam", "UPI / Payment Fraud", "SIM Swap / Identity Theft", "Deepfake Extortion", "Phishing / Suspicious Email", "Social Media Account Takeover", "Online Shopping Fraud", "Other"];

const iconMap: Record<string, LucideIcon> = { MailWarning, PhoneOff, Banknote, Smartphone };

export default function HelplinePage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [leadId, setLeadId] = useState<string | null>(null);
  const [downloadSubmitted, setDownloadSubmitted] = useState(false);
  const [form, setForm] = useState<HelplineInquiry>({ name: "", email: "", issueType: "", urgency: "Not urgent — just researching", description: "", consent: false });
  const [submitted, setSubmitted] = useState(false);

  const handleDownload = (id: string) => {
    if (!email.trim() || !email.includes("@")) return;
    setLeadId(id);
    setTimeout(() => setDownloadSubmitted(true), 500);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.consent) return;
    setTimeout(() => setSubmitted(true), 800);
  };

  const filteredArticles = BLOG_POSTS.filter((a) => ["deepfake-forensics", "digital-evidence-bns", "draft-national-cyber"].includes(a.id));

  if (submitted) {
    return (
      <div className="bg-[#0D0D0D] min-h-screen flex items-center justify-center py-20">
        <div className="max-w-md mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-red-500/10 border border-red-500/20 rounded-md"><CheckCircle2 className="w-7 h-7 text-red-400" /></div>
          <h2 className="text-xl font-sans font-bold text-white">Advice request received</h2>
          <p className="text-sm text-[#999] font-sans">Thank you, <strong className="text-white">{form.name}</strong>. Shubham's team will review your situation and respond within 24 hours. If this is an emergency, please call <strong className="text-white">1930</strong> immediately.</p>
          <button onClick={() => setSubmitted(false)} className="text-xs text-red-400 hover:underline cursor-pointer">Submit another</button>
        </div>
      </div>
    );
  }

  if (downloadSubmitted) {
    return (
      <div className="bg-[#0D0D0D] min-h-screen flex items-center justify-center py-20">
        <div className="max-w-md mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-accent/10 border border-accent/20 rounded-md"><CheckCircle2 className="w-7 h-7 text-accent" /></div>
          <h2 className="text-xl font-sans font-bold text-white">Check your inbox</h2>
          <p className="text-sm text-[#999] font-sans">Your free resource link has been sent to <strong className="text-white">{email}</strong>. Stay safe.</p>
          <button onClick={() => { setDownloadSubmitted(false); setLeadId(null); setEmail(""); }} className="text-xs text-accent hover:underline cursor-pointer">Download another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] min-h-screen text-[#E0E0E0]">
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold mb-4 rounded-md"><PhoneCall className="w-3.5 h-3.5" />Public Helpline</div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black text-white tracking-tighter leading-[0.9]">Cyber crime helpline</h1>
            </ScrollReveal>
            <ScrollReveal delay={0.15}>
            <p className="text-base text-[#999] mt-4 max-w-xl font-sans leading-relaxed">Got scammed? Suspect fraud? You are not alone. Use the resources below or reach out directly for guidance on next steps.</p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
            <div className="mt-6 p-5 bg-black border border-red-500/20 rounded-lg inline-block">
              <span className="text-xs text-[#888] font-sans mb-1 block">National Cyber Crime Helpline</span>
              <span className="text-5xl sm:text-6xl font-black font-sans text-red-400 tracking-tighter block leading-none">1930</span>
              <span className="text-xs text-[#666] font-sans mt-2 block">Call immediately if money has been lost</span>
            </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <div className="flex items-center gap-2 mb-6"><AlertTriangle className="w-4 h-4 text-red-400" /><h2 className="text-xl font-sans font-bold text-white">Current threats</h2></div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {THREAT_ALERTS.map((alert, idx) => {
              const severityColor = alert.severity === "high" ? "border-red-500/20 bg-red-500/5" : alert.severity === "medium" ? "border-yellow-500/20 bg-yellow-500/5" : "border-blue-500/20 bg-blue-500/5";
              const badgeColor = alert.severity === "high" ? "text-red-400 bg-red-500/10" : alert.severity === "medium" ? "text-yellow-400 bg-yellow-500/10" : "text-blue-400 bg-blue-500/10";
              return (
                <ScrollReveal key={alert.id} delay={idx * 0.06}>
                <div className={`p-4 border ${severityColor} rounded-lg`}>
                  <div className="flex items-start gap-3">
                    <ShieldAlert className={`w-4 h-4 shrink-0 mt-0.5 ${alert.severity === "high" ? "text-red-400" : alert.severity === "medium" ? "text-yellow-400" : "text-blue-400"}`} />
                    <div>
                      <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${badgeColor}`}>{alert.severity.toUpperCase()}</span>
                      <p className="text-xs text-[#999] mt-2 font-sans leading-relaxed">{alert.text}</p>
                    </div>
                  </div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <h2 className="text-xl font-sans font-bold text-white mb-6">Quick safety tips</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
            {SAFETY_TIPS.map((tip, idx) => {
              const Icon = iconMap[tip.icon] || ShieldAlert;
              return (
                <ScrollReveal key={tip.id} delay={idx * 0.05}>
                <div className="p-4 bg-[#1A1A1A] border border-white/5 flex items-start gap-3 rounded-lg">
                  <div className="w-8 h-8 shrink-0 bg-black border border-white/5 flex items-center justify-center rounded-md"><Icon className="w-4 h-4 text-accent" /></div>
                  <div>
                    <h3 className="text-sm font-sans font-bold text-white leading-tight">{tip.title}</h3>
                    <p className="text-xs text-[#888] mt-1 font-sans">{tip.description}</p>
                    {tip.link && <a href={tip.link} className="inline-flex items-center gap-1 text-xs text-accent hover:underline mt-1"><ExternalLink className="w-3 h-3" />{tip.action}</a>}
                  </div>
                </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <h2 className="text-xl font-sans font-bold text-white mb-6">Free safety resources</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
            {LEAD_MAGNETS.map((lm, idx) => (
              <ScrollReveal key={lm.id} delay={idx * 0.06}>
              <div key={lm.id} className={`p-5 bg-[#1A1A1A] border transition-all flex flex-col justify-between rounded-lg ${leadId === lm.id ? "border-accent/30 bg-accent/5" : "border-white/5"}`}>
                <div>
                  <span className="text-[10px] text-accent font-bold uppercase tracking-wider">{lm.type}</span>
                  <h3 className="text-sm font-sans font-bold text-white leading-tight mt-2">{lm.title}</h3>
                  <p className="text-xs text-[#777] mt-1 font-sans">{lm.description}</p>
                </div>
                <div className="mt-4 space-y-2">
                  <input type="email" placeholder="your@email.com" value={leadId === lm.id ? email : ""} onChange={(e) => { setEmail(e.target.value); setLeadId(lm.id); }} className="w-full bg-black border border-white/10 px-3 py-2 text-xs text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" />
                  <button onClick={() => handleDownload(lm.id)} disabled={!email.trim() || !email.includes("@")} className="w-full py-2 text-xs font-bold bg-accent text-black hover:bg-accent-dark transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1 rounded-md"><Download className="w-3 h-3" />Download free</button>
                </div>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <h2 className="text-xl font-sans font-bold text-white mb-6">Ask Shubham for advice</h2>
          </ScrollReveal>
          <ScrollReveal>
          <div className="max-w-2xl bg-[#1A1A1A] border border-white/10 p-6 sm:p-8 rounded-lg">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Your name</label>
                  <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-red-400/50 rounded-md" placeholder="Your name" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Email</label>
                  <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-red-400/50 rounded-md" placeholder="your@email.com" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Issue type</label>
                  <select value={form.issueType} onChange={(e) => setForm({ ...form, issueType: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-400/50 rounded-md cursor-pointer">
                    <option value="">Select issue</option>
                    {ISSUE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Urgency</label>
                  <select value={form.urgency} onChange={(e) => setForm({ ...form, urgency: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-red-400/50 rounded-md cursor-pointer">
                    <option>Not urgent — just researching</option><option>Urgent — actively being scammed</option><option>Emergency — money already lost</option>
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Describe your situation</label>
                <textarea rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-red-400/50 rounded-md" placeholder="Tell us what happened. Include any suspicious messages, calls, or transactions you've noticed..." />
              </div>
              <div className="flex items-start gap-3 p-3 bg-black border border-white/5 rounded-md">
                <input type="checkbox" id="hc" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-1 cursor-pointer" />
                <label htmlFor="hc" className="text-xs text-[#999] font-sans">I understand this is for guidance only and does not constitute legal advice or a lawyer-client relationship. If this is an emergency, I will call 1930.</label>
              </div>
              <button type="submit" disabled={!form.consent} className="w-full py-3 bg-red-500 text-black text-sm font-bold hover:bg-red-400 transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-4 h-4" />Submit for guidance</button>
            </form>
          </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#131313] border-t border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
          <div className="flex items-end justify-between mb-6">
            <h2 className="text-xl font-sans font-bold text-white">Related articles</h2>
            <button onClick={() => navigate("/articles")} className="text-xs text-red-400 hover:underline cursor-pointer">View all</button>
          </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl">
            {filteredArticles.map((a, idx) => (
              <ScrollReveal key={a.id} delay={idx * 0.06}>
              <div onClick={() => navigate("/articles/" + a.id)} className="p-4 bg-[#1A1A1A] border border-white/5 hover:border-red-400/20 transition-all cursor-pointer rounded-lg">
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
