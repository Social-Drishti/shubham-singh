import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Newspaper, CheckCircle2, Send, Clock, ExternalLink, Play } from "lucide-react";
import { MEDIA_ARTICLES, PODCASTS, BLOG_POSTS } from "../data/shubhamData";
import { MediaInquiry } from "../types";

const INQUIRY_TYPES = ["Interview", "Expert Quote", "Op-Ed / Column", "Podcast Guest", "Panel Discussion", "Statement Request"];

export default function MediaLanding() {
  const navigate = useNavigate();
  const [form, setForm] = useState<MediaInquiry>({ outlet: "", journalistName: "", email: "", topic: "", inquiryType: "", deadline: "", message: "", consent: false });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.consent) return;
    setTimeout(() => setSubmitted(true), 800);
  };

  if (submitted) {
    return (
      <div className="bg-[#0D0D0D] min-h-screen flex items-center justify-center py-20">
        <div className="max-w-md mx-auto px-4 text-center space-y-4">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-purple-500/10 border border-purple-500/20 rounded-md"><CheckCircle2 className="w-7 h-7 text-purple-400" /></div>
          <h2 className="text-xl font-sans font-bold text-white">Media request received</h2>
          <p className="text-sm text-[#999] font-sans">Thank you, <strong className="text-white">{form.journalistName}</strong>. Your request from <strong className="text-white">{form.outlet}</strong> has been queued. Shubham's office will respond within 24 hours.</p>
          <button onClick={() => setSubmitted(false)} className="text-xs text-purple-400 hover:underline cursor-pointer">Submit another</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] min-h-screen text-[#E0E0E0]">
      <section className="relative overflow-hidden py-20 sm:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-4 rounded-md"><Newspaper className="w-3.5 h-3.5" />For Media &amp; Press</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-sans font-black text-white tracking-tighter leading-[0.9]">Need a cyber expert for your story?</h1>
            <p className="text-base text-[#999] mt-4 max-w-xl font-sans leading-relaxed">I provide expert commentary, op-eds, and podcast appearances on deepfakes, cyber crime trends, digital evidence law, and technology-facilitated crimes. Featured in The Hindu, Mint, and The Wire.</p>
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-[#888]">
              {MEDIA_ARTICLES.map((a) => (
                <a key={a.id} href={a.link} target="_blank" className="flex items-center gap-1 hover:text-white transition-colors"><ExternalLink className="w-3 h-3" />{a.source}</a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#131313] border-y border-white/5 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-sans font-bold text-white mb-6">Recent appearances</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl">
            {PODCASTS.map((pod) => (
              <div key={pod.id} className="p-5 bg-[#1A1A1A] border border-white/5 flex items-start gap-4 rounded-lg">
                <div className="w-16 h-16 shrink-0 bg-black border border-white/5 flex items-center justify-center rounded-md"><Play className="w-5 h-5 text-purple-400" /></div>
                <div>
                  <span className="text-xs text-[#666]">{pod.showName} &middot; EP {pod.episodeNo}</span>
                  <h3 className="text-sm font-sans font-bold text-white mt-0.5">{pod.title}</h3>
                  <span className="text-xs text-[#777]">{pod.duration}</span>
                </div>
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
                  <label className="text-xs text-[#666] font-semibold">Media outlet</label>
                  <input required value={form.outlet} onChange={(e) => setForm({ ...form, outlet: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-purple-400/50 rounded-md" placeholder="e.g. The Hindu, NDTV" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Your name</label>
                  <input required value={form.journalistName} onChange={(e) => setForm({ ...form, journalistName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-purple-400/50 rounded-md" placeholder="Journalist name" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Email</label>
                <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-purple-400/50 rounded-md" placeholder="name@mediaoutlet.com" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Topic</label>
                  <input required value={form.topic} onChange={(e) => setForm({ ...form, topic: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-purple-400/50 rounded-md" placeholder="e.g. Deepfakes in elections" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-[#666] font-semibold">Type</label>
                  <select value={form.inquiryType} onChange={(e) => setForm({ ...form, inquiryType: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white focus:outline-none focus:border-purple-400/50 rounded-md cursor-pointer">
                    <option value="">Select type</option>
                    {INQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Deadline</label>
                <input type="text" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-purple-400/50 rounded-md" placeholder="e.g. Within 48 hours, This week" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[#666] font-semibold">Message / context</label>
                <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2.5 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-purple-400/50 rounded-md" placeholder="Brief context, angle, specific questions you'd like addressed..." />
              </div>
              <div className="flex items-start gap-3 p-3 bg-black border border-white/5 rounded-md">
                <input type="checkbox" id="mc" checked={form.consent} onChange={(e) => setForm({ ...form, consent: e.target.checked })} className="mt-1 cursor-pointer" />
                <label htmlFor="mc" className="text-xs text-[#999] font-sans">I confirm this is a legitimate media inquiry. Contact information will be stored per DPDP guidelines.</label>
              </div>
              <button type="submit" disabled={!form.consent} className="w-full py-3 bg-purple-500 text-black text-sm font-bold hover:bg-purple-400 transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-4 h-4" />Submit media request</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
