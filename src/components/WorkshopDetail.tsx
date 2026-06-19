import { useState, type FormEvent } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CheckCircle2, Send, Clock, Users, MapPin, Shield } from "lucide-react";
import { WORKSHOPS } from "../data/shubhamData";
import { Workshop, PoliceInquiry, LegalInquiry, CorporateInquiry, HelplineInquiry } from "../types";

const POLICE_TOPICS = ["Cyber Awareness Training", "Deepfake Detection", "UPI Fraud Investigation", "OSINT Techniques", "Evidence Law & BSA Compliance"];
const EVIDENCE_TYPES = ["Digital Records / Electronic Documents", "Social Media Evidence", "Deepfake / Synthetic Media", "Server Logs & Network Data", "Other"];

export default function WorkshopDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const workshop = WORKSHOPS.find((w) => w.id === id);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  if (!workshop) {
    return (
      <div className="bg-[#0D0D0D] min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-[#999]">Workshop not found</p>
          <button onClick={() => navigate("/workshops")} className="text-accent hover:underline text-sm cursor-pointer">Go back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0D0D0D] min-h-screen text-[#E0E0E0]">
      <section className="relative overflow-hidden min-h-[50vh] flex items-end">
        <img src={workshop.heroImage} alt={workshop.title} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pb-12 sm:pb-16">
          <button onClick={() => navigate("/workshops")} className="text-xs text-[#999] hover:text-white mb-4 block transition-colors cursor-pointer">&larr; Back</button>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 border border-accent/20 text-accent text-xs font-semibold mb-4 rounded-md"><Shield className="w-3.5 h-3.5" />{workshop.audience}</div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black text-white tracking-tighter leading-[0.9]">{workshop.title}</h1>
            <p className="text-base text-[#bbb] mt-3 font-sans max-w-xl">{workshop.tagline}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-[#131313]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-3 divide-x divide-white/5">
            {workshop.stats.map((s) => (
              <div key={s.label} className="py-6 sm:py-8 px-4 text-center">
                <span className="text-2xl sm:text-3xl font-black font-sans text-accent block tracking-tighter">{s.value}</span>
                <span className="text-[10px] text-[#888] block mt-1">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h2 className="text-lg font-sans font-bold text-white mb-3">About this workshop</h2>
                <p className="text-sm text-[#999] font-sans leading-relaxed">{workshop.longDescription}</p>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-[#666]">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-accent" />{workshop.duration}</span>
                <span className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-accent" />{workshop.format}</span>
              </div>
              <div>
                <h3 className="text-sm font-sans font-bold text-white mb-3">What you will learn</h3>
                <ul className="space-y-2">
                  {workshop.learningOutcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-[#999] font-sans"><CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />{o}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-sans font-bold text-white mb-3">Key outcomes</h3>
                <ul className="space-y-2">
                  {workshop.keyOutcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-[#999] font-sans"><CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />{o}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="lg:col-span-2">
              <WorkshopForm workshop={workshop} />
            </div>
          </div>
        </div>
      </section>

      {workshop.galleryImages.length > 0 && (
        <section className="bg-[#131313] border-y border-white/5 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-lg font-sans font-bold text-white mb-6">From past sessions</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {workshop.galleryImages.map((img) => (
                <div key={img} onClick={() => setSelectedImage(img)} className="aspect-[4/3] overflow-hidden border border-white/5 hover:border-accent/30 transition-all cursor-pointer rounded-lg">
                  <img src={img} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setSelectedImage(null)}>
          <img src={selectedImage} alt="" className="max-w-full max-h-[90vh] object-contain rounded-lg" />
        </div>
      )}
    </div>
  );
}

function WorkshopForm({ workshop }: { workshop: Workshop }) {
  const [policeForm, setPoliceForm] = useState<PoliceInquiry>({ unitName: "", officerName: "", designation: "", state: "", officerCount: "", topics: [], timeline: "Within 30 Days", message: "", consent: false });
  const [legalForm, setLegalForm] = useState<LegalInquiry>({ name: "", email: "", organization: "", caseType: "", evidenceType: "", courtForum: "", description: "", timeline: "Within 30 Days", consent: false });
  const [corpForm, setCorpForm] = useState<CorporateInquiry>({ companyName: "", industry: "", companySize: "", contactName: "", designation: "", email: "", scope: [], concerns: "", timeline: "Within 30 Days", consent: false });
  const [helplineForm, setHelplineForm] = useState<HelplineInquiry>({ name: "", email: "", issueType: "", urgency: "Not urgent — just researching", description: "", consent: false });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-[#1A1A1A] border border-accent/20 p-6 text-center space-y-3 rounded-lg">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 border border-accent/20 rounded-md"><CheckCircle2 className="w-6 h-6 text-accent" /></div>
        <h3 className="text-sm font-sans font-bold text-white">Application received</h3>
        <p className="text-xs text-[#999] font-sans">Thank you for your interest. Shubham's team will reach out within 1 business day.</p>
        <button onClick={() => setSubmitted(false)} className="text-xs text-accent hover:underline cursor-pointer">Submit another</button>
      </div>
    );
  }

  if (workshop.audienceType === "police") {
    const toggleTopic = (t: string) => setPoliceForm((p) => ({ ...p, topics: p.topics.includes(t) ? p.topics.filter((x) => x !== t) : [...p.topics, t] }));
    return (
      <div className="bg-[#1A1A1A] border border-white/10 p-6 rounded-lg">
        <h3 className="text-sm font-sans font-bold text-white mb-4">Apply for this workshop</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Police unit / academy</label><input required value={policeForm.unitName} onChange={(e) => setPoliceForm({ ...policeForm, unitName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="e.g. Maharashtra Police Cyber Cell" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Officer name</label><input required value={policeForm.officerName} onChange={(e) => setPoliceForm({ ...policeForm, officerName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Officer name" /></div>
            <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">State</label><input required value={policeForm.state} onChange={(e) => setPoliceForm({ ...policeForm, state: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="e.g. Maharashtra" /></div>
          </div>
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Topics of interest</label><div className="flex flex-wrap gap-1.5">{POLICE_TOPICS.map((t) => (<button key={t} type="button" onClick={() => toggleTopic(t)} className={`px-2.5 py-1 text-[10px] border transition-all cursor-pointer rounded-md ${policeForm.topics.includes(t) ? "bg-accent text-black border-accent font-semibold" : "bg-black text-[#888] border-white/10 hover:text-white"}`}>{t}</button>))}</div></div>
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Message</label><textarea rows={2} value={policeForm.message} onChange={(e) => setPoliceForm({ ...policeForm, message: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Specific requirements or questions" /></div>
          <div className="flex items-start gap-2 p-2.5 bg-black border border-white/5 rounded-md"><input type="checkbox" id="pc" checked={policeForm.consent} onChange={(e) => setPoliceForm({ ...policeForm, consent: e.target.checked })} className="mt-0.5 cursor-pointer" /><label htmlFor="pc" className="text-[10px] text-[#999] font-sans">I confirm this is an official request from a law enforcement or government agency.</label></div>
          <button type="submit" disabled={!policeForm.consent || policeForm.topics.length === 0} className="w-full py-2.5 bg-accent text-black text-xs font-bold hover:bg-accent-dark transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-3.5 h-3.5" />Apply for consultation</button>
        </form>
      </div>
    );
  }

  if (workshop.audienceType === "legal") {
    return (
      <div className="bg-[#1A1A1A] border border-white/10 p-6 rounded-lg">
        <h3 className="text-sm font-sans font-bold text-white mb-4">Apply for this workshop</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Full name</label><input required value={legalForm.name} onChange={(e) => setLegalForm({ ...legalForm, name: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Your name" /></div>
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Organization / chamber</label><input required value={legalForm.organization} onChange={(e) => setLegalForm({ ...legalForm, organization: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="e.g. Delhi High Court" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Case type</label><input value={legalForm.caseType} onChange={(e) => setLegalForm({ ...legalForm, caseType: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="e.g. Cyber Fraud" /></div>
            <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Evidence type</label><select value={legalForm.evidenceType} onChange={(e) => setLegalForm({ ...legalForm, evidenceType: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-accent/50 rounded-md cursor-pointer"><option value="">Select</option>{EVIDENCE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
          </div>
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Description</label><textarea rows={2} value={legalForm.description} onChange={(e) => setLegalForm({ ...legalForm, description: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Brief context of your requirements" /></div>
          <div className="flex items-start gap-2 p-2.5 bg-black border border-white/5 rounded-md"><input type="checkbox" id="lc" checked={legalForm.consent} onChange={(e) => setLegalForm({ ...legalForm, consent: e.target.checked })} className="mt-0.5 cursor-pointer" /><label htmlFor="lc" className="text-[10px] text-[#999] font-sans">I understand this is for workshop registration and does not constitute a client-lawyer relationship.</label></div>
          <button type="submit" disabled={!legalForm.consent} className="w-full py-2.5 bg-accent text-black text-xs font-bold hover:bg-accent-dark transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-3.5 h-3.5" />Apply for consultation</button>
        </form>
      </div>
    );
  }

  if (workshop.audienceType === "corporate") {
    const SCOPES = ["Network Security Audit", "Executive Threat Protection", "DPDP / Compliance Review", "Incident Response Planning", "Staff Cyber Hygiene Training"];
    const toggleScope = (s: string) => setCorpForm((p) => ({ ...p, scope: p.scope.includes(s) ? p.scope.filter((x) => x !== s) : [...p.scope, s] }));
    return (
      <div className="bg-[#1A1A1A] border border-white/10 p-6 rounded-lg">
        <h3 className="text-sm font-sans font-bold text-white mb-4">Apply for this workshop</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Company name</label><input required value={corpForm.companyName} onChange={(e) => setCorpForm({ ...corpForm, companyName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Company Pvt Ltd" /></div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Contact name</label><input required value={corpForm.contactName} onChange={(e) => setCorpForm({ ...corpForm, contactName: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Your name" /></div>
            <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Email</label><input required type="email" value={corpForm.email} onChange={(e) => setCorpForm({ ...corpForm, email: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="your@company.com" /></div>
          </div>
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Scope of engagement</label><div className="flex flex-wrap gap-1.5">{SCOPES.map((s) => (<button key={s} type="button" onClick={() => toggleScope(s)} className={`px-2.5 py-1 text-[10px] border transition-all cursor-pointer rounded-md ${corpForm.scope.includes(s) ? "bg-accent text-black border-accent font-semibold" : "bg-black text-[#888] border-white/10 hover:text-white"}`}>{s}</button>))}</div></div>
          <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Specific concerns</label><textarea rows={2} value={corpForm.concerns} onChange={(e) => setCorpForm({ ...corpForm, concerns: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Tell us about your current setup or concerns" /></div>
          <div className="flex items-start gap-2 p-2.5 bg-black border border-white/5 rounded-md"><input type="checkbox" id="cc" checked={corpForm.consent} onChange={(e) => setCorpForm({ ...corpForm, consent: e.target.checked })} className="mt-0.5 cursor-pointer" /><label htmlFor="cc" className="text-[10px] text-[#999] font-sans">I confirm this is an official inquiry on behalf of my organization.</label></div>
          <button type="submit" disabled={!corpForm.consent} className="w-full py-2.5 bg-accent text-black text-xs font-bold hover:bg-accent-dark transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-3.5 h-3.5" />Apply for consultation</button>
        </form>
      </div>
    );
  }

  const ISSUE_TYPES = ["Digital Arrest Scam", "UPI / Payment Fraud", "SIM Swap / Identity Theft", "Deepfake Extortion", "Phishing / Suspicious Email", "Social Media Account Takeover", "Online Shopping Fraud", "Other"];
  return (
    <div className="bg-[#1A1A1A] border border-white/10 p-6 rounded-lg">
      <h3 className="text-sm font-sans font-bold text-white mb-4">Apply for this workshop</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Your name</label><input required value={helplineForm.name} onChange={(e) => setHelplineForm({ ...helplineForm, name: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Your name" /></div>
        <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Email</label><input required type="email" value={helplineForm.email} onChange={(e) => setHelplineForm({ ...helplineForm, email: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="your@email.com" /></div>
        <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Issue type</label><select value={helplineForm.issueType} onChange={(e) => setHelplineForm({ ...helplineForm, issueType: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white focus:outline-none focus:border-accent/50 rounded-md cursor-pointer"><option value="">Select issue</option>{ISSUE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
        <div className="space-y-1.5"><label className="text-xs text-[#666] font-semibold">Describe your situation</label><textarea rows={3} value={helplineForm.description} onChange={(e) => setHelplineForm({ ...helplineForm, description: e.target.value })} className="w-full bg-black border border-white/10 px-3 py-2 text-sm text-white placeholder:text-[#555] focus:outline-none focus:border-accent/50 rounded-md" placeholder="Brief description of what happened..." /></div>
        <div className="flex items-start gap-2 p-2.5 bg-black border border-white/5 rounded-md"><input type="checkbox" id="hc" checked={helplineForm.consent} onChange={(e) => setHelplineForm({ ...helplineForm, consent: e.target.checked })} className="mt-0.5 cursor-pointer" /><label htmlFor="hc" className="text-[10px] text-[#999] font-sans">I understand this is for guidance only. If this is an emergency, I will call 1930.</label></div>
        <button type="submit" disabled={!helplineForm.consent} className="w-full py-2.5 bg-accent text-black text-xs font-bold hover:bg-accent-dark transition-all disabled:opacity-30 cursor-pointer flex items-center justify-center gap-1.5 rounded-md"><Send className="w-3.5 h-3.5" />Apply for consultation</button>
      </form>
    </div>
  );
}
