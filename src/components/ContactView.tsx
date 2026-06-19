import React, { useState } from "react";
import { Mail, Phone, Landmark, Lock, CheckCircle2, ShieldAlert, Send } from "lucide-react";
import { InquiryFormData } from "../types";
import ScrollReveal from "./ScrollReveal";

export default function ContactView() {
  const [formData, setFormData] = useState<InquiryFormData>({
    type: "general",
    name: "",
    email: "",
    designationOrTitle: "",
    orgName: "",
    stateOrRegion: "",
    topicOfInterest: "Cyber Security Awareness Training",
    timeline: "Within 30 Days",
    message: "",
    dpdpConsent: false,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    if (!formData.email.trim()) {
      setErrorMsg("Official contact email is required.");
      setIsSubmitting(false);
      return;
    }

    if (!formData.dpdpConsent) {
      setErrorMsg("You must accept the DPDP data storage consent to proceed.");
      setIsSubmitting(false);
      return;
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  return (
    <div className="bg-[#0D0D0D] py-16 text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <ScrollReveal>
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs text-[#666] font-semibold">
            Get in touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black tracking-tighter text-white">
            Initiate contact & booking
          </h2>
          <p className="text-sm text-[#999] font-sans">
            Submit formal requests. Leads are routed dynamically to specific legal, academic, or corporate coordination cells.
          </p>
        </div>
        </ScrollReveal>

        <div className="space-y-10">
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <ScrollReveal>
            <div className="p-5 bg-[#1A1A1A] border border-white/5 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white/5 border border-white/10 text-white shrink-0 rounded-md">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h4 className="text-xs text-[#666] font-semibold">Official email</h4>
                  <a href="mailto:info@shubhamcyberexpert.com" className="text-sm text-white font-sans font-bold hover:underline break-all">office@shubhamcyberexpert.com</a>
                  <p className="text-xs text-[#666]">Standard response: 24-48 Hours</p>
                </div>
              </div>
            </div>
            </ScrollReveal>
            <ScrollReveal delay={0.05}>
            <div className="p-5 bg-[#1A1A1A] border border-white/5 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white/5 border border-white/10 text-white shrink-0 rounded-md">
                  <Phone className="w-4 h-4" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h4 className="text-xs text-[#666] font-semibold">Strategic office line</h4>
                  <p className="text-sm text-white font-sans font-bold">+91 (022) 489-ADVISOR</p>
                  <p className="text-xs text-[#666]">Mon-Fri 10:00 AM - 6:00 PM IST</p>
                </div>
              </div>
            </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
            <div className="p-5 bg-[#1A1A1A] border border-white/5 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="p-2 bg-white/5 border border-white/10 text-white shrink-0 rounded-md">
                  <Landmark className="w-4 h-4" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h4 className="text-xs text-[#666] font-semibold">Office</h4>
                  <p className="text-sm text-[#999] font-sans leading-relaxed">Bandra East Kurla Complex, Mumbai 400051</p>
                </div>
              </div>
            </div>
            </ScrollReveal>
          </div>

          <div>
            <ScrollReveal>
            <div className="p-4 border border-white/10 bg-white/5 flex items-start gap-3 mb-8 rounded-lg">
              <Lock className="w-4 h-4 text-[#888] shrink-0 mt-0.5" />
              <p className="text-xs text-[#999] leading-relaxed font-sans">All communications are stored securely in compliance with India&apos;s <strong className="text-white">Digital Personal Data Protection Act, 2023 (DPDP)</strong>. Your credentials will never be shared or indexed without explicit approval.</p>
            </div>
            </ScrollReveal>

          <ScrollReveal>
          <div className="bg-[#1A1A1A] border border-white/10 p-6 sm:p-8 shadow-xl text-left rounded-lg">
            
            {submitSuccess ? (
              <div className="py-12 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white/5 border border-white/10 text-white mb-2 rounded-md">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-sans font-black tracking-tight text-white">Inquiry forwarded successfully</h3>
                <p className="text-sm text-[#999] max-w-md mx-auto leading-relaxed">
                  Thank you for contacting Shubham Ajit Singh&apos;s office. Your request has been queued under category <strong className="text-white text-xs font-bold">{(formData.type || "general").toUpperCase()}</strong>. An authorized coordinator will review your verification credentials and get back inside 1 business day.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setSubmitSuccess(false);
                      setFormData({
                        type: "general",
                        name: "",
                        email: "",
                        designationOrTitle: "",
                        orgName: "",
                        stateOrRegion: "",
                        topicOfInterest: "Cyber Security Awareness Training",
                        timeline: "Within 30 Days",
                        message: "",
                        dpdpConsent: false,
                      });
                    }}
                    className="px-5 py-3 border border-white/10 bg-[#1A1A1A] hover:bg-white hover:text-black hover:border-white text-sm font-semibold transition-all rounded-md cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="space-y-2">
                  <label htmlFor="form-type" className="text-xs text-[#666] font-semibold block">
                    1. Select inquiry stream
                  </label>
                  <select
                    id="form-type"
                    name="type"
                    value={formData.type}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:border-white rounded-md cursor-pointer"
                  >
                    <option className="bg-[#1A1A1A]" value="govt">Government / Law Enforcement Academy</option>
                    <option className="bg-[#1A1A1A]" value="corporate">Corporate Board & Cyber Hygiene Audit</option>
                    <option className="bg-[#1A1A1A]" value="academic">Academic Institution (Colleges & Universities)</option>
                    <option className="bg-[#1A1A1A]" value="media">Press Column & Media Statement requests</option>
                    <option className="bg-[#1A1A1A]" value="podcast">Podcast Invite & Guest Briefing</option>
                    <option className="bg-[#1A1A1A]" value="general">General Advisory & Cyber Safe questions</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="form-name" className="text-xs text-[#666] font-semibold block">
                      Full name
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Inspector Deshmukh / Dr. Sharma"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-black border border-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:border-white rounded-md"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="form-email" className="text-xs text-[#666] font-semibold block">
                      Official contact email
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      name="email"
                      required
                      placeholder="e.g. name@department.gov.in"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full bg-black border border-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:border-white rounded-md"
                    />
                  </div>
                </div>
                
                {formData.type === "govt" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-black/40 border border-white/5 rounded-md">
                    <div className="space-y-2">
                      <label htmlFor="form-state" className="text-xs text-white font-semibold block">
                        State police force / unit
                      </label>
                      <input
                        id="form-state"
                        type="text"
                        name="stateOrRegion"
                        placeholder="e.g. Maharashtra Police Cyber Cell"
                        value={formData.stateOrRegion || ""}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A1A1A] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none rounded-md"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="form-desig-govt" className="text-xs text-white font-semibold block">
                        Official officer designation
                      </label>
                      <input
                        id="form-desig-govt"
                        type="text"
                        name="designationOrTitle"
                        placeholder="e.g. Assistant Commissioner / Inspector"
                        value={formData.designationOrTitle || ""}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A1A1A] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none rounded-md"
                      />
                    </div>
                  </div>
                )}

                {formData.type === "corporate" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-black/40 border border-white/5 rounded-md">
                    <div className="space-y-2">
                      <label htmlFor="form-org-corp" className="text-xs text-white font-semibold block">
                        Company / corporation name
                      </label>
                      <input
                        id="form-org-corp"
                        type="text"
                        name="orgName"
                        placeholder="e.g. Apex FinTech India Ltd"
                        value={formData.orgName || ""}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A1A1A] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none rounded-md"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="form-desig-corp" className="text-xs text-white font-semibold block">
                        Corporate title (Director/CISO)
                      </label>
                      <input
                        id="form-desig-corp"
                        type="text"
                        name="designationOrTitle"
                        placeholder="e.g. Chief Information Security Officer"
                        value={formData.designationOrTitle || ""}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A1A1A] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none rounded-md"
                      />
                    </div>
                  </div>
                )}

                {formData.type === "academic" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-black/40 border border-white/5 rounded-md">
                    <div className="space-y-2">
                      <label htmlFor="form-org-cad" className="text-xs text-white font-semibold block">
                        Academic university / college
                      </label>
                      <input
                        id="form-org-cad"
                        type="text"
                        name="orgName"
                        placeholder="e.g. SNDT Women&apos;s University, Mumbai"
                        value={formData.orgName || ""}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A1A1A] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none rounded-md"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="form-desig-cad" className="text-xs text-white font-semibold block">
                        Staff role / placement
                      </label>
                      <input
                        id="form-desig-cad"
                        type="text"
                        name="designationOrTitle"
                        placeholder="e.g. Dean of Computer Applications"
                        value={formData.designationOrTitle || ""}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A1A1A] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none rounded-md"
                      />
                    </div>
                  </div>
                )}

                {formData.type === "media" && (
                  <div className="p-4 bg-black/40 border border-white/5 rounded-md space-y-3">
                    <div className="space-y-2">
                      <label htmlFor="form-org-press" className="text-xs text-white font-semibold block">
                        Media outlet / publisher name
                      </label>
                      <input
                        id="form-org-press"
                        type="text"
                        name="orgName"
                        placeholder="e.g. The Hindu Editorial Desk"
                        value={formData.orgName || ""}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A1A1A] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none rounded-md"
                      />
                    </div>
                  </div>
                )}

                {formData.type === "podcast" && (
                  <div className="p-4 bg-black/40 border border-white/5 rounded-md space-y-3">
                    <div className="space-y-2">
                      <label htmlFor="form-org-pod" className="text-xs text-white font-semibold block">
                        Show name & hosting network
                      </label>
                      <input
                        id="form-org-pod"
                        type="text"
                        name="orgName"
                        placeholder="e.g. Tech Talk India"
                        value={formData.orgName || ""}
                        onChange={handleInputChange}
                        className="w-full bg-[#1A1A1A] border border-white/10 px-3 py-2 text-sm text-white focus:outline-none rounded-md"
                      />
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label htmlFor="form-topic" className="text-xs text-[#666] font-semibold block">
                      Topic under consideration
                    </label>
                    <select
                      id="form-topic"
                      name="topicOfInterest"
                      value={formData.topicOfInterest}
                      onChange={handleInputChange}
                      className="w-full bg-black border border-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:border-white rounded-md cursor-pointer"
                    >
                      <option className="bg-[#1A1A1A]" value="Cyber Security Awareness Training">Cyber Security Awareness Training</option>
                      <option className="bg-[#1A1A1A]" value="Yashoda AI collaboration briefing">Yashoda AI collaboration briefing</option>
                      <option className="bg-[#1A1A1A]" value="Deepfake Detection advanced cell lab">Deepfake Detection advanced cell lab</option>
                      <option className="bg-[#1A1A1A]" value="Corporate spear phishing & Hygiene Audits">Corporate spear phishing & Hygiene Audits</option>
                      <option className="bg-[#1A1A1A]" value="Podcast / Opinion Columns briefing">Podcast / Opinion Columns briefing</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="form-timeline" className="text-xs text-[#666] font-semibold block">
                      Timeline requirement
                    </label>
                    <select
                      id="form-timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full bg-black border border-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:border-white rounded-md cursor-pointer"
                    >
                      <option className="bg-[#1A1A1A]" value="Within 30 Days">Within 30 Days</option>
                      <option className="bg-[#1A1A1A]" value="Within 60 Days">Within 60 Days</option>
                      <option className="bg-[#1A1A1A]" value="Corporate emergency (Asap)">Corporate emergency (Asap)</option>
                      <option className="bg-[#1A1A1A]" value="Flexible Schedule">Flexible Schedule</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="form-msg" className="text-xs text-[#666] font-semibold block">
                    Advisory requirements / message context
                  </label>
                  <textarea
                    id="form-msg"
                    name="message"
                    required
                    rows={4}
                    placeholder="Provide specific administrative context, required dates, cell details or legal scope briefings..."
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full bg-black border border-white/5 px-4 py-3 text-sm text-white focus:outline-none focus:border-white rounded-md"
                  />
                </div>

                <div className="flex items-start gap-3 p-4 bg-black border border-white/5 rounded-md">
                  <input
                    id="form-dpdp"
                    type="checkbox"
                    name="dpdpConsent"
                    checked={formData.dpdpConsent}
                    onChange={handleInputChange}
                    className="w-4 h-4 border border-white/10 bg-black text-white focus:ring-0 mt-1 cursor-pointer rounded"
                  />
                  <label htmlFor="form-dpdp" className="text-sm text-[#999] leading-relaxed select-none cursor-pointer font-sans">
                    I consent to the secure storage of my contact information in accordance with India&apos;s <strong className="text-white font-bold text-xs">Digital Personal Data Protection Act (DPDP), 2023</strong> and verified privacy guidelines of @shubhamcyberexpert.
                  </label>
                </div>

                {errorMsg && (
                  <div className="p-4 bg-black border border-white/5 text-sm text-white flex items-center gap-2 rounded-md">
                    <ShieldAlert className="w-4 h-4 text-white shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 text-sm font-semibold bg-white text-black hover:bg-[#E0E0E0] active:scale-[0.99] transition-all rounded-md cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4 text-black" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Verifying...
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 font-bold">
                      <Send className="w-4 h-4 text-black" />
                      Forward confidential inquiry
                    </span>
                  )}
                </button>

              </form>
            )}

          </div>
          </ScrollReveal>

          </div>
        </div>

      </div>
    </div>
  );
}