import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Tag, ChevronRight } from "lucide-react";
import { BLOG_POSTS } from "../data/shubhamData";
import { BlogPost } from "../types";

export default function ArticleView() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const article = BLOG_POSTS.find((p) => p.id === id);

  if (!article) {
    return (
      <div className="bg-[#0D0D0D] min-h-screen py-16 text-center">
        <p className="text-sm text-[#666]">Article not found</p>
        <button onClick={() => navigate("/articles")} className="mt-4 text-sm text-white underline cursor-pointer">Back to articles</button>
      </div>
    );
  }

  const relatedArticles = (article.relatedIds || [])
    .map((rid) => BLOG_POSTS.find((p) => p.id === rid))
    .filter((p): p is BlogPost => p !== undefined);

  return (
    <div className="bg-[#0D0D0D] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate("/articles")}
          className="inline-flex items-center gap-1.5 text-xs text-[#888] hover:text-white transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to articles
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <article className="lg:col-span-8 space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-[#666]">
                <span className="bg-white/5 border border-white/5 px-2 py-0.5 rounded">{article.category}</span>
                <span>{article.date}</span>
                <span>{article.readTime}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-black tracking-tighter text-white leading-[0.9]">{article.title}</h1>
              {article.subtitle && <p className="text-lg text-[#999] font-sans italic">{article.subtitle}</p>}
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1 text-xs text-[#555] border border-white/5 px-2 py-0.5 rounded"><Tag className="w-2.5 h-2.5" />{tag}</span>
                ))}
              </div>
            </div>

            {article.image && (
              <div className="aspect-[16/9] overflow-hidden border border-white/10 bg-black rounded-lg">
                <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
              </div>
            )}

            {article.takeaways && (
              <div className="p-6 bg-[#1A1A1A] border border-accent/20 space-y-3 rounded-lg">
                <h2 className="text-sm font-sans font-black tracking-tight text-accent uppercase">Key takeaways</h2>
                <ul className="space-y-2">
                  {article.takeaways.map((t, i) => (
                    <li key={i} className="text-sm text-[#ccc] leading-relaxed flex items-start gap-2 font-sans">
                      <span className="text-accent mt-1.5 shrink-0"><ChevronRight className="w-3 h-3" /></span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="prose-custom space-y-6 text-sm text-[#ccc] leading-relaxed font-sans">
              {article.sections?.map((section, idx) => (
                <div key={idx}>
                  <h2 className="text-xl font-sans font-black tracking-tight text-white mb-3">{section.heading}</h2>
                  {section.subsections?.map((sub, j) => (
                    <div key={j} className="mb-4">
                      {sub.subheading && <h3 className="text-base font-sans font-bold text-white mb-2">{sub.subheading}</h3>}
                      <p className="text-sm text-[#ccc] leading-relaxed font-sans">{sub.content}</p>
                    </div>
                  ))}
                  {!section.subsections && section.content && <p className="text-sm text-[#ccc] leading-relaxed font-sans">{section.content}</p>}
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 overflow-hidden border border-white/10 rounded-full">
                  <img src="/about--profile-photo--aboutme--001.webp" alt="" className="w-full h-full object-cover" />
                </div>
                <div>
                  <span className="text-sm font-bold text-white block font-sans">Shubham Ajit Singh</span>
                  <span className="text-xs text-[#666] font-sans">Cyber Forensic Investigator</span>
                </div>
              </div>
            </div>
          </article>

          <aside className="lg:col-span-4 space-y-8">
            {article.references && article.references.length > 0 && (
              <div className="p-6 bg-[#1A1A1A] border border-white/5 rounded-lg">
                <h3 className="text-sm font-sans font-black tracking-tight text-white mb-4">References</h3>
                <ul className="space-y-2">
                  {article.references.map((ref, i) => (
                    <li key={i} className="text-xs text-[#888] font-sans leading-relaxed">{ref}</li>
                  ))}
                </ul>
              </div>
            )}

            {relatedArticles.length > 0 && (
              <div className="p-6 bg-[#1A1A1A] border border-white/5 rounded-lg">
                <h3 className="text-sm font-sans font-black tracking-tight text-white mb-4">Related articles</h3>
                <div className="space-y-3">
                  {relatedArticles.map((r) => (
                    <button
                      key={r.id}
                      onClick={() => navigate(`/articles/${r.id}`)}
                      className="block text-left w-full group cursor-pointer"
                    >
                      <span className="text-xs text-[#666]">{r.category}</span>
                      <p className="text-xs text-white font-bold leading-tight mt-0.5 group-hover:text-accent transition-colors">{r.title}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
