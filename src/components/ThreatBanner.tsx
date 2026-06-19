import { useState, useEffect } from "react";
import { AlertTriangle, X, ChevronRight } from "lucide-react";
import { THREAT_ALERTS } from "../data/shubhamData";

export default function ThreatBanner() {
  const [isVisible, setIsVisible] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % THREAT_ALERTS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  if (!isVisible || THREAT_ALERTS.length === 0) return null;

  const alert = THREAT_ALERTS[currentIndex];

  const severityColor = alert.severity === "high"
    ? "bg-red-500/10 border-red-500/20 text-red-300"
    : "bg-yellow-500/10 border-yellow-500/20 text-yellow-300";

  return (
    <div className={`${severityColor} border-b px-4 py-2.5 relative`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 min-w-0">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <p className="text-xs sm:text-sm font-sans leading-snug">{alert.text}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % THREAT_ALERTS.length)}
            className="text-xs opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
          >
            {currentIndex + 1}/{THREAT_ALERTS.length}
          </button>
          <button
            onClick={() => setIsVisible(false)}
            className="opacity-40 hover:opacity-100 transition-opacity cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
