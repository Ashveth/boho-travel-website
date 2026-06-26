"use client";

import React, { useState, useEffect } from "react";
import { getFeed, saveFeed, CommunityPost } from "@/utils/db";
import { useTribe } from "@/context/TribeContext";
import { MessageSquare, Heart, Share2, Compass, Plus, MessageCircle, Send } from "lucide-react";

interface CommentItem {
  id: string;
  postId: string;
  author: string;
  content: string;
  date: string;
}

export default function CommunityFeed() {
  const { user, triggerNotification, tribe } = useTribe();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [filter, setFilter] = useState<"all" | "buddy">("all");
  
  // Post states
  const [content, setContent] = useState("");
  const [isBuddyRequest, setIsBuddyRequest] = useState(false);
  const [destination, setDestination] = useState("");
  const [travelDates, setTravelDates] = useState("");
  const [budget, setBudget] = useState("");

  // Comment states
  const [comments, setComments] = useState<{ [postId: string]: CommentItem[] }>({});
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentInput, setCommentInput] = useState("");

  useEffect(() => {
    setPosts(getFeed());

    // Seed default comments
    const initialComments: { [postId: string]: CommentItem[] } = {
      "post-1": [
        { id: "c-1", postId: "post-1", author: "Riya Sen", content: "I'm in! Meeting you at Thane. Got my saddle bags packed.", date: "1 hour ago" },
        { id: "c-2", postId: "post-1", author: "Ishaan Mehta", content: "Would love to join, but my bike is in servicing. Have a safe ride troop!", date: "30 mins ago" }
      ],
      "post-2": [
        { id: "c-3", postId: "post-2", author: "Dev Dixit", content: "Are the waterfalls safe for swimming right now?", date: "4 hours ago" }
      ]
    };
    setComments(initialComments);
  }, []);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      alert("Post content is empty!");
      return;
    }

    const newPost: CommunityPost = {
      id: "post-" + (posts.length + 1),
      authorName: user?.name || "Explorer",
      authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
      content,
      likes: 0,
      commentsCount: 0,
      date: "Just now",
      type: isBuddyRequest ? "buddy-request" : "general",
      ...(isBuddyRequest && {
        buddyDetails: {
          destination: destination.trim() || "Western Ghats",
          travelDates: travelDates.trim() || "Upcoming Weekend",
          budget: budget.trim() || "Shared expenses"
        }
      })
    };

    const updatedPosts = [newPost, ...posts];
    saveFeed(updatedPosts);
    setPosts(updatedPosts);
    triggerNotification("Post Published!", isBuddyRequest ? "Buddy search broadcasted to all active Bohians." : "Status update broadcasted on the wall.");

    // Reset Form
    setContent("");
    setIsBuddyRequest(false);
    setDestination("");
    setTravelDates("");
    setBudget("");
  };

  const handleLike = (postId: string) => {
    const updated = posts.map((p) => {
      if (p.id === postId) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    });
    saveFeed(updated);
    setPosts(updated);
  };

  const handleAddComment = (postId: string) => {
    if (!commentInput.trim()) return;

    const newComment: CommentItem = {
      id: "c-" + Date.now(),
      postId,
      author: user?.name || "Bohian Guest",
      content: commentInput,
      date: "Just now"
    };

    setComments((prev) => ({
      ...prev,
      [postId]: [...(prev[postId] || []), newComment]
    }));

    // Update comment count on post
    const updated = posts.map((p) => {
      if (p.id === postId) {
        return { ...p, commentsCount: p.commentsCount + 1 };
      }
      return p;
    });
    saveFeed(updated);
    setPosts(updated);

    setCommentInput("");
  };

  const handleWhatsAppShare = (post: CommunityPost) => {
    if (!post.buddyDetails) return;
    const text = `Hey! Check out this BOHO Travel Buddy match request:\n📍 Destination: ${post.buddyDetails.destination}\n📅 Dates: ${post.buddyDetails.travelDates}\n💰 Budget: ${post.buddyDetails.budget}\nJoin the movement at BOHO!`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedText}`;
    
    // Open in tab
    window.open(whatsappUrl, "_blank");
    triggerNotification("Link Compiled!", "WhatsApp share request generated successfully.");
  };

  const displayedPosts = filter === "all" ? posts : posts.filter((p) => p.type === "buddy-request");

  return (
    <div className="relative w-full max-w-5xl mx-auto py-16 px-4 grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* Left Column: Post Composer and Filter */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Toggle filter */}
        <div className="bg-charcoal/30 border border-white/5 rounded-2xl p-4">
          <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase block mb-3">WALL FILTERS</span>
          <div className="space-y-2">
            <button
              onClick={() => setFilter("all")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-left flex items-center justify-between transition-all ${
                filter === "all"
                  ? "bg-accent-bg border border-accent-tribe/20 text-accent-tribe"
                  : "bg-black/20 border border-transparent text-white/50 hover:text-white"
              }`}
            >
              <span>🏕️ Tribe Wall</span>
              <Compass size={14} />
            </button>
            <button
              onClick={() => setFilter("buddy")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-left flex items-center justify-between transition-all ${
                filter === "buddy"
                  ? "bg-accent-bg border border-accent-tribe/20 text-accent-tribe"
                  : "bg-black/20 border border-transparent text-white/50 hover:text-white"
              }`}
            >
              <span>🤝 Travel Buddies</span>
              <Plus size={14} />
            </button>
          </div>
        </div>

        {/* Post composer */}
        {user ? (
          <form onSubmit={handleCreatePost} className="bg-charcoal/30 border border-white/5 rounded-2xl p-6 space-y-4">
            <span className="font-mono text-[9px] text-accent-tribe tracking-widest uppercase block border-b border-white/5 pb-2">BROADCAST SIGNAL</span>
            
            <div>
              <textarea
                required
                rows={3}
                placeholder="Share coordinates, packing questions, or search for buddy..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
              />
            </div>

            {/* Travel Buddy switch */}
            <div className="flex items-center justify-between border-t border-white/5 pt-3">
              <span className="text-[10px] text-white/55 font-bold uppercase tracking-wider">Search for Travel Buddy?</span>
              <input
                type="checkbox"
                checked={isBuddyRequest}
                onChange={(e) => setIsBuddyRequest(e.target.checked)}
                className="w-4 h-4 accent-accent-tribe rounded focus:outline-none"
              />
            </div>

            {/* Travel Buddy parameters */}
            {isBuddyRequest && (
              <div className="space-y-2 pt-2 animate-fade-in-up text-[10px]">
                <input
                  type="text"
                  required
                  placeholder="Target Destination (e.g. Bhandardara)"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Dates (e.g. Sat-Sun)"
                    value={travelDates}
                    onChange={(e) => setTravelDates(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Est Budget (e.g. ₹2500)"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-2 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-accent-tribe hover:bg-accent-tribe-hover py-2.5 rounded-xl text-black font-black text-[10px] uppercase tracking-widest transition-all shadow-md shadow-accent-glow"
            >
              Broadcast Signal
            </button>
          </form>
        ) : (
          <div className="bg-black/20 border border-white/5 rounded-2xl p-6 text-center">
            <p className="text-xs text-white/40 font-light leading-relaxed">
              Unlock broadcasting panel by signing into the BOHO clan portal.
            </p>
          </div>
        )}

      </div>

      {/* Right Column: Feed List */}
      <div className="lg:col-span-8 space-y-6">
        
        {displayedPosts.length > 0 ? (
          displayedPosts.map((post) => {
            const isCommentsOpen = activeCommentPostId === post.id;
            const postComments = comments[post.id] || [];

            return (
              <div
                key={post.id}
                className="bg-charcoal/30 border border-white/5 rounded-3xl p-6 md:p-8 space-y-4"
              >
                {/* Post Author */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.authorAvatar}
                      alt={post.authorName}
                      className="w-10 h-10 rounded-full border border-white/10 object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">{post.authorName}</h4>
                      <span className="text-[9px] text-white/30 font-mono">{post.date}</span>
                    </div>
                  </div>

                  {post.type === "buddy-request" && (
                    <span className="px-2.5 py-1 rounded bg-accent-bg border border-accent-tribe/20 text-[9px] font-bold text-accent-tribe uppercase tracking-widest font-mono">
                      🤝 BUDDY SEARCH
                    </span>
                  )}
                </div>

                {/* Content */}
                <p className="text-xs md:text-sm text-white/70 leading-relaxed font-light whitespace-pre-line">
                  {post.content}
                </p>

                {/* Optional Image */}
                {post.image && (
                  <div 
                    className="w-full h-64 rounded-2xl bg-cover bg-center border border-white/5" 
                    style={{ backgroundImage: `url(${post.image})` }}
                  />
                )}

                {/* Buddy parameters details box */}
                {post.type === "buddy-request" && post.buddyDetails && (
                  <div className="bg-black/40 border border-white/5 rounded-2xl p-4 grid grid-cols-3 gap-2 text-center">
                    <div className="border-r border-white/5">
                      <span className="text-[8px] text-white/30 uppercase font-mono block mb-0.5">TARGET</span>
                      <span className="text-[10px] font-bold text-white uppercase truncate block px-1">{post.buddyDetails.destination}</span>
                    </div>
                    <div className="border-r border-white/5">
                      <span className="text-[8px] text-white/30 uppercase font-mono block mb-0.5">DATES</span>
                      <span className="text-[10px] font-bold text-white uppercase truncate block px-1">{post.buddyDetails.travelDates}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-white/30 uppercase font-mono block mb-0.5">BUDGET</span>
                      <span className="text-[10px] font-bold text-accent-tribe uppercase truncate block px-1">{post.buddyDetails.budget}</span>
                    </div>
                  </div>
                )}

                {/* Interactive triggers */}
                <div className="flex gap-6 border-t border-white/5 pt-4 text-[10px] uppercase font-mono font-bold">
                  
                  <button
                    onClick={() => handleLike(post.id)}
                    className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors"
                  >
                    <Heart size={14} className="text-accent-tribe" />
                    <span>{post.likes} LIKES</span>
                  </button>

                  <button
                    onClick={() => setActiveCommentPostId(isCommentsOpen ? null : post.id)}
                    className="flex items-center gap-1.5 text-white/50 hover:text-white transition-colors"
                  >
                    <MessageSquare size={14} className="text-accent-tribe" />
                    <span>{postComments.length} COMMENTS</span>
                  </button>

                  {post.type === "buddy-request" && (
                    <button
                      onClick={() => handleWhatsAppShare(post)}
                      className="flex items-center gap-1.5 text-white/50 hover:text-green-400 transition-colors ml-auto"
                    >
                      <Share2 size={14} />
                      <span>SHARE TO WHATSAPP</span>
                    </button>
                  )}
                </div>

                {/* Commenting Box Section */}
                {isCommentsOpen && (
                  <div className="border-t border-white/5 pt-4 space-y-4 animate-fade-in-up">
                    {/* List Existing comments */}
                    {postComments.length > 0 && (
                      <div className="space-y-2.5">
                        {postComments.map((c) => (
                          <div key={c.id} className="bg-black/30 border border-white/5 rounded-xl p-3 text-[11px] leading-relaxed">
                            <div className="flex justify-between font-bold text-[9px] text-white/40 uppercase mb-1">
                              <span>{c.author}</span>
                              <span className="font-mono">{c.date}</span>
                            </div>
                            <p className="text-white/80 font-light">{c.content}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Write new comment */}
                    {user ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Write comment..."
                          value={commentInput}
                          onChange={(e) => setCommentInput(e.target.value)}
                          className="flex-grow bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                        />
                        <button
                          onClick={() => handleAddComment(post.id)}
                          className="px-4 py-2 bg-accent-tribe text-black rounded-xl hover:bg-accent-tribe-hover font-black transition-colors"
                        >
                          <Send size={12} />
                        </button>
                      </div>
                    ) : (
                      <p className="text-[10px] text-white/30 text-center font-mono">SIGN IN TO LOG COMMENT ON THIS FIELD RECORD</p>
                    )}
                  </div>
                )}

              </div>
            );
          })
        ) : (
          <div className="text-center py-12 bg-charcoal/10 border border-white/5 rounded-3xl">
            <p className="text-xs text-white/45 font-light">No signal feeds matching filters. Broadcast yours.</p>
          </div>
        )}

      </div>

    </div>
  );
}
