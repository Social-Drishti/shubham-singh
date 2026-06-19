import { useNavigate } from "react-router-dom";
import { ArrowRight, Users, Clock } from "lucide-react";
import { Workshop } from "../types";

interface WorkshopCardProps {
  key?: string;
  workshop: Workshop;
}

export default function WorkshopCard({ workshop }: WorkshopCardProps) {
  const navigate = useNavigate();
  const colorMap: Record<string, string> = { police: "text-accent border-accent/30", legal: "text-blue-400 border-blue-500/30", corporate: "text-yellow-400 border-yellow-500/30", public: "text-red-400 border-red-500/30" };

  return (
    <div className="group relative bg-[#1A1A1A] border border-white/5 card-hover overflow-hidden cursor-pointer rounded-lg"
      onClick={() => navigate(`/workshops/${workshop.id}`)}
    >
      <div className="aspect-[16/9] overflow-hidden">
        <img src={workshop.heroImage} alt={workshop.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
      </div>
      <div className="p-5 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-sans font-black text-white leading-tight group-hover:text-accent transition-colors">{workshop.title}</h3>
          <ArrowRight className="w-4 h-4 text-[#555] group-hover:text-accent shrink-0 mt-1 transition-colors" />
        </div>
        <p className="text-xs text-[#777] font-sans leading-relaxed line-clamp-2">{workshop.tagline}</p>
        <div className="flex flex-wrap items-center gap-3 text-[10px] text-[#666]">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{workshop.duration}</span>
          <span className="flex items-center gap-1"><Users className="w-3 h-3" />{workshop.format}</span>
        </div>
        <div className="flex items-center gap-2 pt-2 border-t border-white/5">
          {workshop.stats.slice(0, 2).map((s) => (
            <span key={s.label} className="text-[11px] font-bold text-white">{s.value} <span className="font-normal text-[#666]">{s.label}</span></span>
          ))}
        </div>
        <span className={`inline-block text-[10px] font-bold px-2 py-0.5 border ${colorMap[workshop.audienceType] || "border-white/10 text-[#888]"} rounded`}>{workshop.audience}</span>
      </div>
    </div>
  );
}
