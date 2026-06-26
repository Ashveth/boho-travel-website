"use client";

import React, { useState, useEffect } from "react";
import { getBlogs, saveBlogs, BlogPost } from "@/utils/db";
import { useTribe } from "@/context/TribeContext";
import { BookOpen, Calendar, User, Clock, Plus, X, Heart } from "lucide-react";

export default function BlogSection() {
  const { user, triggerNotification, tribe } = useTribe();
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [activeBlog, setActiveBlog] = useState<BlogPost | null>(null);
  
  // Write blog states
  const [isWriting, setIsWriting] = useState(false);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Trekking Guides");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  useEffect(() => {
    setBlogs(getBlogs());
  }, []);

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("Memoir title and story body are required!");
      return;
    }

    const newBlog: BlogPost = {
      id: "blog-" + (blogs.length + 1),
      title,
      author: user?.name || "Anonymous Explorer",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      readTime: `${Math.max(1, Math.ceil(content.split(" ").length / 200))} min read`,
      category,
      excerpt: excerpt.trim() || content.substring(0, 100) + "...",
      content,
      imageUrl: imageUrl.trim() || "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80"
    };

    const updatedBlogs = [newBlog, ...blogs];
    saveBlogs(updatedBlogs);
    setBlogs(updatedBlogs);
    setIsWriting(false);
    triggerNotification("Story Shared! 📖", "Your travel memoir has been published to the BOHO index.");

    // Reset Form
    setTitle("");
    setExcerpt("");
    setContent("");
    setImageUrl("");
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto py-16 px-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
        <div>
          <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block mb-3">SECTION 08 / BOHIAN KNOWLEDGE BASE</span>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight text-glow">
            BOHIAN JOURNAL
          </h2>
          <p className="text-sm text-white/50 font-light mt-2 max-w-md">
            Field journals, packing guides, and survival accounts written by explorers directly from the dust.
          </p>
        </div>

        {user ? (
          <button
            onClick={() => setIsWriting(true)}
            className="flex items-center gap-1.5 px-5 py-3 rounded-full bg-accent-bg border border-accent-tribe/20 text-accent-tribe hover:bg-accent-tribe hover:text-black font-black text-xs uppercase tracking-widest transition-all duration-300 mt-6 md:mt-0 shadow-md"
          >
            <Plus size={14} />
            Share Your Memoir
          </button>
        ) : (
          <span className="text-[10px] text-white/30 uppercase tracking-wider font-mono mt-4 md:mt-0">
            SIGN IN TO PUBLISH FIELD STORIES
          </span>
        )}
      </div>

      {/* Blogs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {blogs.map((blog) => (
          <div
            key={blog.id}
            onClick={() => setActiveBlog(blog)}
            className="bg-charcoal/30 border border-white/5 rounded-3xl overflow-hidden glass-panel-hover flex flex-col justify-between"
          >
            <div>
              {/* Cover visual */}
              <div
                className="w-full h-48 bg-cover bg-center border-b border-white/5"
                style={{ backgroundImage: `url(${blog.imageUrl})` }}
              />
              {/* Content text */}
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono font-bold tracking-widest text-accent-tribe uppercase">
                    {blog.category}
                  </span>
                  <span className="text-[9px] font-mono text-white/40">{blog.readTime}</span>
                </div>
                <h3 className="text-xl font-black text-white leading-tight uppercase mb-3 tracking-wide">
                  {blog.title}
                </h3>
                <p className="text-xs text-white/50 font-light leading-relaxed mb-6">
                  {blog.excerpt}
                </p>
              </div>
            </div>

            {/* Footer summary */}
            <div className="border-t border-white/5 p-6 flex justify-between items-center bg-black/10">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[10px] font-bold text-white uppercase">
                  {blog.author.charAt(0)}
                </div>
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">{blog.author}</span>
              </div>
              <span className="text-[9px] font-mono text-white/30">{blog.date}</span>
            </div>
          </div>
        ))}
      </div>

      {/* READ BLOG DIALOG */}
      {activeBlog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-none" onClick={() => setActiveBlog(null)} />
          <div className="relative w-full max-w-2xl bg-charcoal border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[85vh] animate-fade-in-up">
            <button
              onClick={() => setActiveBlog(null)}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors z-20"
            >
              <X size={16} />
            </button>
            <div className="overflow-y-auto">
              <div className="h-64 bg-cover bg-center" style={{ backgroundImage: `url(${activeBlog.imageUrl})` }} />
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-4">
                  <span className="text-xs font-mono font-bold tracking-widest text-accent-tribe uppercase">{activeBlog.category}</span>
                  <div className="flex gap-4 text-[10px] font-mono text-white/40">
                    <span className="flex items-center gap-1"><Clock size={10} /> {activeBlog.readTime}</span>
                    <span className="flex items-center gap-1"><Calendar size={10} /> {activeBlog.date}</span>
                  </div>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white leading-tight uppercase tracking-wider mb-6">{activeBlog.title}</h3>
                
                <div className="text-sm text-white/70 leading-relaxed font-light whitespace-pre-line space-y-4">
                  {activeBlog.content}
                </div>
                
                <div className="border-t border-white/5 pt-6 mt-8 flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent-bg border border-accent-tribe/20 flex items-center justify-center text-xs font-black text-accent-tribe">
                      {activeBlog.author.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <span className="font-bold text-white block uppercase tracking-wider">{activeBlog.author}</span>
                      <span className="text-[9px] text-white/30 font-mono">BOHO CONTRIBUTOR</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WRITE STORY DIALOG */}
      {isWriting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-none" onClick={() => setIsWriting(false)} />
          <div className="relative w-full max-w-xl bg-charcoal border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 p-6 md:p-8 animate-fade-in-up">
            <button
              onClick={() => setIsWriting(false)}
              className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
            >
              <X size={16} />
            </button>
            <div className="text-center mb-6">
              <span className="font-mono text-[9px] text-accent-tribe tracking-widest uppercase block mb-1">FIELD LOGGING SYSTEM</span>
              <h3 className="text-2xl font-black text-white uppercase tracking-wider">SHARE YOUR MEMOIR</h3>
            </div>
            
            <form onSubmit={handlePublish} className="space-y-4 text-xs">
              <div>
                <label className="block text-[9px] text-white/40 uppercase tracking-widest font-mono mb-1">Story Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Lost in the mist of Harishchandragad"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[9px] text-white/40 uppercase tracking-widest font-mono mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-accent-tribe font-mono"
                  >
                    <option value="Trekking Guides">Trekking Guides</option>
                    <option value="Campfire Diaries">Campfire Diaries</option>
                    <option value="Rider Chronicles">Rider Chronicles</option>
                    <option value="Survival Tips">Survival Tips</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] text-white/40 uppercase tracking-widest font-mono mb-1">Photographic Link URL</label>
                  <input
                    type="text"
                    placeholder="Paste landscape image link..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe font-mono text-[9px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[9px] text-white/40 uppercase tracking-widest font-mono mb-1">Brief Summary</label>
                <input
                  type="text"
                  placeholder="One sentence hook..."
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                />
              </div>

              <div>
                <label className="block text-[9px] text-white/40 uppercase tracking-widest font-mono mb-1">The memoir body</label>
                <textarea
                  required
                  rows={6}
                  placeholder="Write details of your exploration..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent-tribe hover:bg-accent-tribe-hover py-3 rounded-xl text-black font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-accent-glow"
              >
                Publish story
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
