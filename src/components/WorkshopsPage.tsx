import ScrollReveal from "./ScrollReveal";
import WorkshopCard from "./WorkshopCard";
import { WORKSHOPS } from "../data/shubhamData";

export default function WorkshopsPage() {
  return (
    <div className="relative min-h-screen py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black text-white tracking-tighter">Workshops & training</h1>
            <p className="text-sm text-[#999] mt-3 max-w-lg mx-auto font-sans">Hands-on sessions designed for police, legal professionals, corporates, and the public. Each workshop includes practical exercises and take-home resources.</p>
          </div>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WORKSHOPS.filter((w) => w.featured).map((w) => (
            <ScrollReveal key={w.id} delay={0.05}>
              <WorkshopCard workshop={w} />
            </ScrollReveal>
          ))}
          {WORKSHOPS.filter((w) => !w.featured).map((w) => (
            <ScrollReveal key={w.id} delay={0.05}>
              <WorkshopCard workshop={w} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
