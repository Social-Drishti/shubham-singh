import { useState } from "react";
import { Flag, CheckCircle, ShieldAlert } from "lucide-react";
import { CAMPAIGNS } from "../data/shubhamData";

export default function CampaignsView() {
  const [activeCampaignId, setActiveCampaignId] = useState<string>("yashoda-ai");
  const currentCampaign = CAMPAIGNS.find((c) => c.id === activeCampaignId) || CAMPAIGNS[0];

  return (
    <div className="bg-[#0D0D0D] py-16 text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs text-[#666] font-semibold">
            Campaigns
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black tracking-tighter text-white mt-2">
            Flagship safety actions
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-3 mb-12">
          {CAMPAIGNS.map((c) => {
            const isActive = c.id === activeCampaignId;
            return (
              <button
                key={c.id}
                onClick={() => setActiveCampaignId(c.id)}
                className={`px-5 py-3 border text-sm font-semibold transition-all duration-200 cursor-pointer w-full sm:w-auto rounded-md ${
                  isActive
                    ? "bg-white border-white text-black"
                    : "bg-[#1A1A1A] border-white/5 text-[#888] hover:text-white"
                }`}
              >
                {c.title}
                {c.featured && (
                  <span className={`ml-2 text-xs px-1.5 py-0.5 rounded ${
                    isActive ? "bg-black text-white" : "bg-white text-black"
                  }`}>
                    Flagship
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="aspect-[21/9] overflow-hidden border border-white/10 bg-black mb-8 rounded-lg">
          <img
            src="/campaigns--yashoda-ai--andaman-chronicle-ncw--001.jpg"
            alt={currentCampaign.title}
            className="w-full h-full object-cover transition-all duration-700"
          />
        </div>

        <div className="bg-[#1A1A1A] border border-white/10 p-8 rounded-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Flag className="w-4 h-4 text-white" />
                  <span className="text-xs font-semibold text-[#666]">
                    {currentCampaign.scope}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-white">
                  {currentCampaign.title}
                </h3>
                <p className="font-sans italic text-[#999] border-l border-white/15 pl-4 py-1">
                  &ldquo;{currentCampaign.tagline}&rdquo;
                </p>
              </div>

              <p className="text-sm text-[#999] leading-relaxed font-sans">
                {currentCampaign.fullOverview}
              </p>

              <div className="space-y-3">
                {currentCampaign.keyOutcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-[#0D0D0D] border border-white/5 rounded-lg">
                    <CheckCircle className="w-4 h-4 text-white shrink-0 mt-0.5" />
                    <span className="text-sm text-[#999] font-sans">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 bg-black border border-white/5 space-y-4 rounded-lg">
                <span className="text-xs text-[#666] font-semibold block border-b border-white/5 pb-2">
                  Footprint
                </span>
                <div>
                  <span className="text-xs text-[#666] block">Reach</span>
                  <span className="text-sm text-white font-bold block mt-1 font-sans">{currentCampaign.reach}</span>
                </div>
                <div>
                  <span className="text-xs text-[#666] block">Audience</span>
                  <span className="text-sm text-[#999] block mt-1 font-sans">{currentCampaign.audience}</span>
                </div>
              </div>

              <div className="p-6 border border-white/10 bg-white/5 space-y-3 rounded-lg">
                <div className="flex items-center gap-2 text-white">
                  <ShieldAlert className="w-4 h-4" />
                  <span className="text-xs font-semibold">Safety SOP</span>
                </div>
                <p className="text-sm text-[#999] leading-relaxed font-sans">
                  Regulatory agents never conduct investigations on insecure platforms or demand money transfers over calls.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}