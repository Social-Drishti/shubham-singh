import { useState } from "react";
import { Play, Newspaper, CheckCircle2, Video, ExternalLink } from "lucide-react";
import { MEDIA_ARTICLES, PODCASTS } from "../data/shubhamData";

export default function MediaView() {
  const [selectedPodcastId, setSelectedPodcastId] = useState<string>("chill-hour-87");
  const currentPodcast = PODCASTS.find((p) => p.id === selectedPodcastId) || PODCASTS[0];

  return (
    <div className="bg-[#0D0D0D] py-16 text-[#E0E0E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs text-[#666] font-semibold">
            Media
          </span>
          <h2 className="text-4xl sm:text-5xl font-sans font-black tracking-tighter text-white">
            Press & podcasts
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-8">
            <h3 className="text-lg font-sans font-black tracking-tight text-white flex items-center gap-2">
              <Video className="w-5 h-5" />
              Broadcasts
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PODCASTS.map((pod) => {
                const isSelected = pod.id === selectedPodcastId;
                return (
                  <button
                    key={pod.id}
                    onClick={() => setSelectedPodcastId(pod.id)}
                    className={`text-left p-5 border transition-all duration-300 flex flex-col justify-between h-44 cursor-pointer rounded-md ${
                      isSelected
                        ? "bg-white border-white text-black font-bold"
                        : "bg-[#1A1A1A] border-white/5 text-[#888] hover:border-white/15"
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-0.5 border rounded font-semibold ${
                          isSelected ? "bg-black text-white border-black" : "bg-[#0D0D0D] text-white border-white/5"
                        }`}>
                          {pod.showName}
                        </span>
                        <span className={`text-sm ${isSelected ? "text-black/80" : "text-[#666]"}`}>
                          {pod.duration}
                        </span>
                      </div>
                      <h4 className={`text-sm font-sans font-black tracking-tight line-clamp-2 ${isSelected ? "text-black" : "text-white"}`}>
                        {pod.title}
                      </h4>
                    </div>
                    <div className={`flex items-center justify-between pt-2 border-t text-sm ${isSelected ? "border-black/10 text-black/85" : "border-white/5 text-[#666]"}`}>
                      <span>Guest: {pod.guestOf}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="bg-[#1A1A1A] border border-white/10 p-6 space-y-6 rounded-lg">
              <div className="aspect-video bg-black border border-white/5 overflow-hidden relative flex items-center justify-center group rounded-md">
                <img
                  src={currentPodcast.image}
                  alt={currentPodcast.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                <div className="relative z-20 text-center space-y-4">
                  <div className="w-16 h-16 bg-white hover:bg-[#E0E0E0] text-black flex items-center justify-center mx-auto transition-transform duration-200 cursor-pointer rounded-md">
                    <Play className="w-6 h-6 translate-x-[1.5px]" />
                  </div>
                  <h5 className="text-xs text-white/90 font-semibold">
                    {currentPodcast.showName} &bull; EP {currentPodcast.episodeNo}
                  </h5>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-sm text-[#999] leading-relaxed font-sans">{currentPodcast.summary}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentPodcast.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 p-3 bg-[#0D0D0D] border border-white/5 rounded-lg">
                      <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                      <span className="text-sm text-[#999] font-sans">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-sans font-black tracking-tight text-white flex items-center gap-2">
              <Newspaper className="w-5 h-5" />
              Press
            </h3>

            <div className="space-y-4">
              {MEDIA_ARTICLES.map((article) => (
                <div key={article.id} className="p-5 bg-[#1A1A1A] border border-white/5 hover:border-white/10 transition-all duration-200 space-y-3 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-sans font-black text-white">{article.source}</span>
                    <span className="text-xs text-[#666]">{article.date}</span>
                  </div>
                  <h4 className="text-sm font-sans font-black tracking-tight text-white leading-snug">{article.title}</h4>
                  <p className="text-sm text-[#999] font-sans">{article.summary}</p>
                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-white hover:underline inline-flex items-center gap-1 font-sans"
                  >
                    Read <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}