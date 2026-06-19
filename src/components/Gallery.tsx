import { useState } from "react";
import { X } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const GALLERY_IMAGES = [
  "/about--future-shift-labs--homepage--001.jpg",
  "/about--future-shift-labs--homepage--002.jpg",
  "/about--future-shift-labs--homepage--008.png",
  "/about--future-shift-labs--homepage--011.jpg",
  "/about--future-shift-labs--homepage--015.jpg",
  "/about--future-shift-labs--homepage--020.jpg",
  "/about--future-shift-labs--homepage--025.png",
  "/about--future-shift-labs--homepage--028.png",
  "/about--future-shift-labs--homepage--030.jpg",
  "/about--future-shift-labs--homepage--033.jpg",
];

export default function Gallery() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <section className="bg-[#0D0D0D] py-16 sm:py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="text-center mb-10">
          <span className="text-xs text-accent font-semibold">In action</span>
          <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tighter text-white leading-none mt-2">Workshops & events</h2>
        </div>
        </ScrollReveal>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
          {GALLERY_IMAGES.map((img) => (
            <div key={img} onClick={() => setSelected(img)} className="aspect-[4/3] overflow-hidden border border-white/5 hover:border-accent/30 hover:scale-[1.02] transition-all duration-300 cursor-pointer rounded-lg">
              <img src={img} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
        <p className="text-xs text-[#666] text-center mt-8 font-sans">Real photos from training sessions, workshops, and institutional engagements across India</p>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <button onClick={() => setSelected(null)} className="absolute top-4 right-4 text-white/60 hover:text-white transition-colors cursor-pointer"><X className="w-6 h-6" /></button>
          <img src={selected} alt="" className="max-w-full max-h-[85vh] object-contain rounded-lg" />
        </div>
      )}
    </section>
  );
}
