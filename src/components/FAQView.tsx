import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HelpCircle, ChevronDown, ChevronUp, Bookmark, Landmark } from "lucide-react";
import { FAQS } from "../data/shubhamData";
import ScrollReveal from "./ScrollReveal";

export default function FAQView() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-[#0D0D0D] py-16 text-[#E0E0E0]">
      <div className="max-w-4xl mx-auto px-4">
        
        <ScrollReveal>
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <span className="text-xs text-[#666] font-semibold">
            Frequently asked questions
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black tracking-tighter text-white">
            Clear, credible answers
          </h2>
          <p className="text-sm text-[#999] font-sans">
            Direct clarifications regarding academic dual-degrees, legal boundaries, and operational service constraints.
          </p>
        </div>
        </ScrollReveal>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <ScrollReveal key={index} delay={index * 0.05}>
              <div
                key={index}
                className="bg-[#1A1A1A] border border-white/5 overflow-hidden transition-all duration-300 rounded-lg"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-5 h-5 text-white shrink-0 mt-0.5" />
                    <span className="font-sans font-black tracking-tight text-sm sm:text-base text-white">
                      {faq.question}
                    </span>
                  </div>
                  <div className="text-white">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="p-5 pt-0 border-t border-white/5 bg-[#1A1A1A]/40 text-sm text-[#999] leading-relaxed space-y-3 font-sans">
                        <p>{faq.answer}</p>
                        <div className="flex items-center gap-1.5 text-xs text-[#666] mt-2 font-semibold">
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>Regulatory alignment: {faq.category} dossier context</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              </ScrollReveal>
            );
          })}
        </div>
        <div className="mt-12 p-6 border border-white/10 bg-white/5 text-left space-y-2 rounded-lg">
          <h4 className="text-xs text-white flex items-center gap-1.5 font-semibold">
            <Landmark className="w-4 h-4" />
            Statutory verification standard
          </h4>
          <p className="text-sm text-[#999] leading-relaxed font-sans">
            Answers published on this dossier are mapped to active legislative policies matching the Cyber Law standards of India, the IT Amendment Act 2008, BNS, and BNSS guidelines for synthetic media presentation.
          </p>
        </div>

      </div>
    </div>
  );
}