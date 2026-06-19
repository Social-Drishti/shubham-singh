import { useNavigate } from "react-router-dom";
import { ArrowRight, BookOpen, Shield, Newspaper } from "lucide-react";
import ThreatBanner from "./ThreatBanner";
import Hero from "./Hero";
import EmergencyStrip from "./EmergencyStrip";
import LeadMagnetCard from "./LeadMagnetCard";
import WorkshopCard from "./WorkshopCard";
import Gallery from "./Gallery";
import ScrollReveal from "./ScrollReveal";
import { QUICK_STATS, TESTIMONIALS, BLOG_POSTS, SERVICES, WORKSHOPS } from "../data/shubhamData";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="space-y-0 pb-16">
      <ThreatBanner />
      <Hero />
      <EmergencyStrip />

      <section className="relative border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
            {QUICK_STATS.map((stat, idx) => (
              <ScrollReveal key={idx} delay={idx * 0.05}>
                <div className="py-8 sm:py-10 px-4 sm:px-6 text-center">
                  <span className="text-3xl sm:text-4xl font-black font-sans text-accent block tracking-tighter">{stat.value}</span>
                  <span className="text-xs text-[#888] block mt-1.5">{stat.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs text-accent font-semibold">Workshops</span>
                <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tighter text-white leading-none mt-2">Training in action</h2>
              </div>
              <button onClick={() => navigate("/workshops")} className="hidden sm:flex items-center gap-1 text-xs text-accent hover:underline cursor-pointer">
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WORKSHOPS.filter((w) => w.featured).slice(0, 3).map((w) => (
              <ScrollReveal key={w.id} delay={0.05}>
                <WorkshopCard workshop={w} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 border-y border-white/5 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img src="/about--future-shift-labs--homepage--011.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-glow-accent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <ScrollReveal>
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 mb-4 rounded-md">
                <Newspaper className="w-3 h-3 text-[#666]" />
                <span className="text-xs text-[#666] font-semibold">As seen in</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-[#555] font-sans font-bold tracking-wider">
                <span className="hover:text-white transition-colors">THE HINDU</span>
                <span className="hover:text-white transition-colors">MINT</span>
                <span className="hover:text-white transition-colors">THE WIRE</span>
                <span className="hover:text-white transition-colors">NCW</span>
                <span className="hover:text-white transition-colors">MAHARASHTRA POLICE</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 sm:gap-10 p-6 sm:p-8 glass glow-accent rounded-lg">
              <div className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 overflow-hidden border border-white/10 rounded-full">
                <img src="/about--profile-photo--aboutme--001.webp" alt="Shubham Ajit Singh" className="w-full h-full object-cover" />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-sm sm:text-base text-[#999] font-sans leading-relaxed">
                  &ldquo;I help institutions turn digital footprints into court-proof evidence.&rdquo;
                </p>
                <p className="text-xs text-[#666] mt-2 font-sans">
                  Shubham Ajit Singh &middot; BCA + BA LLB &middot; 7+ years in cyber forensics
                </p>
              </div>
              <button
                onClick={() => navigate("/services")}
                className="shrink-0 px-5 py-3 border border-white/10 hover:border-accent/30 text-white text-xs font-bold hover:bg-accent/5 transition-all cursor-pointer rounded-md"
              >
                See services
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-xs text-[#666] font-semibold">Services</span>
                <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tighter text-white leading-none mt-2">What I offer</h2>
              </div>
              <button onClick={() => navigate("/services")} className="hidden sm:flex items-center gap-1 text-xs text-accent hover:underline cursor-pointer">
                View all <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {SERVICES.map((item, idx) => (
              <ScrollReveal key={item.id} delay={idx * 0.04}>
                <div
                  onClick={() => navigate("/services")}
                  className="p-5 bg-[#1A1A1A] border border-white/5 card-hover group cursor-pointer rounded-lg"
                >
                  <h3 className="text-sm font-sans font-black tracking-tight text-white leading-tight mb-2 group-hover:text-accent transition-colors">{item.title}</h3>
                  <p className="text-xs text-[#777] font-sans leading-relaxed">{item.shortDesc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <LeadMagnetCard />

      <section className="relative py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="text-xs text-[#666] font-semibold">Testimonials</span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tighter text-white leading-none mt-2">Trusted by</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {TESTIMONIALS.slice(0, 3).map((t, idx) => (
              <ScrollReveal key={t.id} delay={idx * 0.08}>
                <div className="p-5 bg-[#1A1A1A] border border-white/5 card-hover flex flex-col justify-between rounded-lg">
                  <p className="text-xs text-[#999] italic leading-relaxed font-sans mb-4">&ldquo;{t.quote}&rdquo;</p>
                  <div className="border-t border-white/5 pt-3">
                    <span className="text-sm text-white font-bold block font-sans">{t.name}</span>
                    <span className="text-xs text-[#666] block mt-0.5">{t.affiliation}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-16 sm:py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="text-xs text-[#666] font-semibold">Recent articles</span>
              <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tighter text-white leading-none mt-2">From the field</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {BLOG_POSTS.slice(0, 3).map((post, idx) => (
              <ScrollReveal key={post.id} delay={idx * 0.08}>
                <div
                  onClick={() => navigate(`/articles/${post.id}`)}
                  className="group p-5 bg-[#1A1A1A] border border-white/5 card-hover cursor-pointer rounded-lg"
                >
                  <div className="flex items-center gap-2 text-xs text-[#666] mb-3">
                    <span className="bg-white/5 px-2 py-0.5 border border-white/5 rounded">{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="text-sm font-sans font-black tracking-tight text-white leading-tight mb-2 group-hover:text-accent transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-xs text-[#777] font-sans leading-relaxed line-clamp-2">{post.excerpt}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal delay={0.1}>
            <div className="text-center mt-8">
              <button
                onClick={() => navigate("/articles")}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 border border-white/10 bg-[#1A1A1A] hover:border-accent/30 hover:text-accent text-white text-xs font-semibold transition-all cursor-pointer rounded-md"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Read all articles
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <Gallery />
    </div>
  );
}
