import { useNavigate } from "react-router-dom";
import { MessageCircle, ArrowRight, X } from "lucide-react";
import { useState, useEffect } from "react";

export default function ConsultationCTA() {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600 && !dismissed) {
        setShow(true);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed]);

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-3 sm:p-4 pointer-events-none">
      <div className="max-w-7xl mx-auto flex justify-end">
        <div className="bg-[#1A1A1A] border border-accent/20 shadow-2xl shadow-accent/5 p-3 sm:p-4 flex items-center gap-3 sm:gap-4 pointer-events-auto rounded-lg">
          <div className="hidden sm:flex items-center justify-center w-10 h-10 bg-accent/10 border border-accent/20 rounded-md">
            <MessageCircle className="w-5 h-5 text-accent" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-sans font-bold text-white">Need urgent help?</p>
            <p className="text-xs text-[#777] font-sans">Talk to Shubham's advisory team</p>
          </div>
          <button
            onClick={() => navigate("/contact")}
            className="px-4 py-2.5 bg-accent text-black text-xs font-bold hover:bg-accent-dark transition-all flex items-center gap-1.5 cursor-pointer rounded-md"
          >
            Apply for consultation
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => { setShow(false); setDismissed(true); }}
            className="text-[#555] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
