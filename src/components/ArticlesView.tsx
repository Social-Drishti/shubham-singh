import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Tag, ChevronRight } from "lucide-react";
import { BLOG_POSTS } from "../data/shubhamData";
import { BlogPost } from "../types";
import ScrollReveal from "./ScrollReveal";

const ALL_CATEGORIES = ["All", "Forensics", "Legal", "Investigation", "Campaign", "Policy"];

export default function ArticlesView() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = BLOG_POSTS.filter((post) => {
    const matchCategory = activeCategory === "All" || post.category === activeCategory;
    const matchSearch = !searchQuery || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className="bg-[#0D0D0D] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="border border-white/10 bg-[#1A1A1A] p-8 sm:p-12 mb-12 rounded-lg">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-xs text-[#888] mb-4">
              <span>Featured Articles</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-sans font-black tracking-tighter text-white leading-none">
              By Shubham Ajit Singh
            </h1>
            <p className="text-sm text-[#999] mt-4 max-w-2xl font-sans leading-relaxed">
              Technical deep-dives on digital forensics, cyber investigation methodology, evidence law, and policy analysis. Each article reflects direct field experience from law enforcement training, case consultations, and institutional advisory work.
            </p>
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs cursor-pointer border transition-all rounded-md ${
                  activeCategory === cat
                    ? "bg-white text-black font-semibold border-white"
                    : "border-white/5 text-[#888] bg-[#1A1A1A] hover:text-white hover:border-white/15"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666]" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#1A1A1A] border border-white/10 text-white text-sm py-2.5 pl-10 pr-4 focus:outline-none focus:border-white/30 transition-colors placeholder:text-[#555] rounded-md"
            />
          </div>
        </div>
        </ScrollReveal>

        <div className="text-xs text-[#666] mb-6">
          {filtered.length} Article{filtered.length !== 1 ? "s" : ""}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-white/10 rounded-lg">
            <p className="text-sm text-[#666]">No articles match your search</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filtered.map((post, idx) => (
              <ScrollReveal key={post.id} delay={idx * 0.04}>
                <ArticleCard post={post} />
              </ScrollReveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ArticleCard({ post }: { post: BlogPost }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/articles/${post.id}`)}
      className="group bg-[#1A1A1A] border border-white/5 card-hover p-6 sm:p-8 cursor-pointer rounded-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-9 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#666]">
            <span className="bg-white/5 border border-white/5 px-2 py-0.5 rounded">{post.category}</span>
            <span>{post.date}</span>
            <span>{post.readTime}</span>
          </div>

          <h3 className="text-lg sm:text-xl font-sans font-black tracking-tight text-white leading-tight group-hover:underline transition-all">
            {post.title}
          </h3>

          {post.subtitle && (
            <p className="text-sm text-[#999] font-sans italic">{post.subtitle}</p>
          )}

          <p className="text-sm text-[#999] font-sans leading-relaxed line-clamp-2">{post.excerpt}</p>

          <div className="flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className="inline-flex items-center gap-1 text-xs text-[#555] border border-white/5 px-2 py-0.5 rounded">
                <Tag className="w-2.5 h-2.5" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3 flex lg:justify-end items-start pt-1">
          <span className="inline-flex items-center gap-1.5 text-xs text-white/30 group-hover:text-white transition-colors font-sans">
            Read <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </div>
  );
}
