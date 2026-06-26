"use client";

import React, { useState } from "react";
import { useTribe, TribeType } from "@/context/TribeContext";
import { Compass, Check } from "lucide-react";
import confetti from "canvas-confetti";

export default function TribeSelector() {
  const { tribe, setTribe, registerUser, triggerNotification } = useTribe();
  const [hoveredSide, setHoveredSide] = useState<TribeType | null>(null);
  
  // Custom states for submission form integration
  const [viewMode, setViewMode] = useState<"select" | "join">("select");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [registeredName, setRegisteredName] = useState("");
  const [registeredEmail, setRegisteredEmail] = useState("");

  const tribes = [
    {
      id: "chhora" as TribeType,
      name: "BOHO CHHORA",
      tag: "THE TRAIL SEEKER 🐻",
      bgImage: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
      description: "A Boho Chhora is a man who travels on his own terms. He chooses his own path.",
      traits: ["Explorer", "Risk Taker", "Rider", "Adventurer", "Trail Seeker"],
      color: "from-amber-500/20 to-black",
      glowColor: "rgba(212,175,55,0.2)",
      borderColor: "border-gold/30",
      accentText: "text-gold",
      hexColor: "#d4af37"
    },
    {
      id: "chhori" as TribeType,
      name: "BOHO CHHORI",
      tag: "THE WILD SPIRIT 🌿",
      bgImage: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80",
      description: "She doesn't need permission. A Boho Chhori is a woman who travels beyond permission. She moves freely. She writes her own rules.",
      traits: ["Explorer", "Storyteller", "Free Spirit", "Wild Soul", "Wanderer"],
      color: "from-emerald-500/20 to-black",
      glowColor: "rgba(74,222,128,0.2)",
      borderColor: "border-green-400/30",
      accentText: "text-green-400",
      hexColor: "#4ade80"
    }
  ];

  const activeTribeData = tribes.find((t) => t.id === tribe) || tribes[0];
  const activeColor = activeTribeData.hexColor;

  const handleClaimSpot = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;

    setIsSubmitting(true);
    
    try {
      const response = await fetch("/api/tribe-join", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          tribe: tribe,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Register user in the database context so they are logged in!
        const username = formData.name.toLowerCase().replace(/\s+/g, "_");
        registerUser(username, formData.name, formData.email);
        
        setRegisteredName(formData.name);
        setRegisteredEmail(formData.email);
        setSubmitted(true);
        
        // Fire confetti
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: tribe === "chhora" ? ["#d4af37", "#000000", "#ffffff"] : ["#4ade80", "#000000", "#ffffff"]
        });
        
        triggerNotification(
          "Welcome to the Tribe! 🏕️",
          `Your explorer spot for BOHO ${tribe.toUpperCase()} has been secured successfully.`
        );
      } else {
        triggerNotification(
          "Submission Failed ❌",
          data.error || "Please try again."
        );
      }
    } catch (err: any) {
      console.error("Submission error:", err);
      triggerNotification(
        "Network Error ❌",
        "Could not connect to the server. Please check your connection."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setViewMode("select");
    setSubmitted(false);
    setFormData({ name: "", email: "" });
  };

  return (
    <div className="relative w-full min-h-[80vh] flex flex-col justify-center py-16 px-4 overflow-hidden border-t border-b border-white/5 bg-black/10">
      {/* Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-charcoal/10 to-[#050505] pointer-events-none" />

      {viewMode === "select" ? (
        <>
          {/* Header Info */}
          <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
            <span className="font-serif italic text-2xl text-white block mb-2">Pick your side</span>
            <span className="font-mono text-[10px] tracking-[0.25em] font-black uppercase block text-accent-tribe">
              ARE YOU A BOHO CHHORA OR BOHO CHHORI?
            </span>
          </div>

          {/* Selector Container */}
          <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-8 items-stretch justify-center h-[500px]">
            {tribes.map((item) => {
              const isActive = tribe === item.id;
              const isHovered = hoveredSide === item.id;
              const isAnyHovered = hoveredSide !== null;

              // Determine flex size based on hover state
              let flexClass = "flex-1";
              if (isHovered) flexClass = "md:flex-[1.4]";
              else if (isAnyHovered) flexClass = "md:flex-[0.8]";

              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredSide(item.id)}
                  onMouseLeave={() => setHoveredSide(null)}
                  onClick={() => setTribe(item.id)}
                  className={`relative overflow-hidden rounded-3xl border transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${flexClass} ${
                    isActive ? `border-accent-tribe shadow-2xl` : "border-white/5 hover:border-white/20"
                  } flex flex-col justify-end p-6 md:p-12 cursor-none`}
                  style={{
                    boxShadow: isActive ? `0 0 40px ${item.glowColor}` : "none",
                  }}
                >
                  {/* Background image overlay */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-1000 transform scale-105"
                    style={{
                      backgroundImage: `url(${item.bgImage})`,
                      filter: isHovered || isActive ? "grayscale(0%) brightness(40%)" : "grayscale(80%) brightness(20%)",
                    }}
                  />
                  
                  {/* Overlay gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-t ${item.color} to-transparent opacity-85 pointer-events-none`} />

                  {/* Selection Active Dot */}
                  <div className="absolute top-6 right-6 flex items-center justify-center">
                    {isActive ? (
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-tribe text-black font-black text-[9px] uppercase tracking-widest shadow-md">
                        <Check size={10} strokeWidth={3} />
                        Active Tribe
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-black/40 backdrop-blur-md opacity-60 hover:opacity-100 transition-opacity">
                        <Compass size={14} className="text-white" />
                      </div>
                    )}
                  </div>

                  {/* Content Panel */}
                  <div className="relative z-10 text-left">
                    <h3 className="text-3xl md:text-4xl font-black text-white mb-2 uppercase tracking-wider">
                      {item.name}
                    </h3>

                    {/* Detailed Tribe description shown on hover/select */}
                    {(isHovered || isActive) ? (
                      <div className="space-y-4 animate-fade-in-up">
                        <p className="text-xs md:text-sm text-white/80 font-light leading-relaxed max-w-md">
                          {item.description}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setViewMode("join");
                          }}
                          className="flex items-center justify-center w-full md:w-auto px-6 py-3 rounded-xl bg-accent-tribe hover:bg-accent-tribe-hover text-black font-black text-[10px] uppercase tracking-widest transition-all duration-300 shadow-md cursor-none"
                        >
                          THAT&apos;S ME →
                        </button>
                      </div>
                    ) : (
                      /* Traits Chips when collapsed */
                      <div className="flex flex-wrap gap-2 mb-2">
                        {item.traits.map((trait) => (
                          <span
                            key={trait}
                            className={`text-[9px] md:text-[10px] font-mono px-3 py-1 rounded-full bg-black/50 border backdrop-blur-sm tracking-wider ${
                              isActive ? "border-accent-tribe/30 text-white/95" : "border-white/10 text-white/50"
                            }`}
                          >
                            {trait}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Dynamic 3D submission form & scratch card */
        <div className="w-full relative z-10">
          
          {/* Header Row */}
          <div className="flex justify-between items-center w-full max-w-6xl mx-auto mb-8 px-4 relative z-20">
            <button 
              onClick={handleReset}
              className="text-white/40 hover:text-white transition-colors text-[10px] font-mono tracking-widest uppercase flex items-center gap-1.5 cursor-none"
            >
              ← BACK
            </button>
            <span className="text-white/30 text-[10px] font-mono tracking-[0.3em] uppercase select-none">B O H O</span>
          </div>

          {/* Split Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 w-full max-w-6xl mx-auto px-4 items-center">
            
            {/* Left Side: Campaign details */}
            <div className="lg:col-span-6 text-left space-y-6">
              <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block">
                — BOHO {tribe.toUpperCase()} —
              </span>
              
              <h2 className="text-5xl md:text-7xl font-black text-white leading-none uppercase tracking-tight">
                SOMETHING <br />
                <span className="text-accent-tribe text-glow">INSANE</span>
              </h2>
              
              <p className="font-mono text-sm text-white/90 italic tracking-wider">
                is being forged for you.
              </p>
              
              <p className="text-xs md:text-sm text-white/50 leading-relaxed font-light max-w-md pt-2">
                {tribe === "chhora"
                  ? "You weren't built for itineraries or Instagram reels. You were built for ridgelines at 5am, rivers no Uber can reach, and campfires where the stories get stranger as the night gets longer. We built this for exactly you."
                  : "You weren't built to follow. You were built to blaze. For midnight kayaking through glowing marine bays, mountain ridge ascends under foggy monsoons, and wild paths uncharted by tourism. This is for you."}
              </p>
              
              {/* Counters */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8 max-w-md">
                <div>
                  <span className="text-3xl font-black text-white font-mono">24</span>
                  <span className="text-[9px] text-white/30 font-mono block uppercase tracking-widest mt-1">days till it&apos;s real</span>
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-mono">12</span>
                  <span className="text-[9px] text-white/30 font-mono block uppercase tracking-widest mt-1">states. no tourists.</span>
                </div>
                <div>
                  <span className="text-3xl font-black text-white font-mono">∞</span>
                  <span className="text-[9px] text-white/30 font-mono block uppercase tracking-widest mt-1">stories forever</span>
                </div>
              </div>

              {/* Social Footer */}
              <div className="flex gap-6 font-mono text-[9px] tracking-widest text-white/20 pt-4">
                <span className="hover:text-white transition-colors cursor-none">INSTAGRAM</span>
                <span className="hover:text-white transition-colors cursor-none">FACEBOOK</span>
                <span className="hover:text-white transition-colors cursor-none">YOUTUBE</span>
              </div>
            </div>

            {/* Right Side: Interactive Scratch card & Form */}
            <div className="lg:col-span-6 relative">
              
              {/* Counter Badge */}
              <div className="flex flex-col text-left mb-6">
                <div className="flex items-baseline gap-1.5 font-mono">
                  <span className="text-4xl md:text-5xl font-black text-white">
                    {submitted ? "2,866" : "2,865"}
                  </span>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-black">Bohians are already inside</span>
                </div>
                
                {/* Glowing progress line */}
                <div className="relative w-full h-[2px] bg-white/10 mt-3 rounded-full overflow-visible">
                  <div 
                    className="absolute h-full bg-accent-tribe transition-all duration-1000 shadow-glow"
                    style={{ width: submitted ? "75%" : "70%", backgroundColor: activeColor }}
                  />
                  <div 
                    className="absolute w-2 h-2 rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-1000 transform -translate-y-1/2 top-1/2"
                    style={{ left: submitted ? "75%" : "70%", backgroundColor: activeColor }}
                  />
                </div>
              </div>

              {/* Form Card */}
              <div className="w-full min-h-[320px] bg-charcoal/40 border border-white/5 rounded-3xl p-6 md:p-8 relative flex flex-col justify-center overflow-hidden">
                
                {!submitted ? (
                  <>
                    {/* Subscription Form */}
                    <form onSubmit={handleClaimSpot} className="space-y-6 text-left relative z-20">
                      <div>
                        <label className="text-[10px] text-white/30 uppercase tracking-widest font-mono block mb-1">your first name</label>
                        <input 
                          type="text" 
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="your first name" 
                          className="w-full bg-transparent border-b border-white/15 focus:border-accent-tribe py-2 text-sm text-white placeholder-white/10 focus:outline-none tracking-wide cursor-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-white/30 uppercase tracking-widest font-mono block mb-1 font-semibold flex justify-between items-center">
                          <span>your@email.com</span>
                          <span className="text-[8px] text-[#fbd12b]/60">zero spam, ever</span>
                        </label>
                        <input 
                          type="email" 
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="your@email.com" 
                          className="w-full bg-transparent border-b border-white/15 focus:border-accent-tribe py-2 text-sm text-white placeholder-white/10 focus:outline-none tracking-wide cursor-none"
                        />
                      </div>
                      
                      <button 
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full text-black py-4 rounded-xl font-mono font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-accent-glow cursor-none flex items-center justify-center gap-2 mt-4"
                        style={{ backgroundColor: activeColor }}
                      >
                        {isSubmitting ? "Securing Spot..." : "CLAIM MY SPOT IN THE WILD +"}
                      </button>
                      
                      <p className="text-[9px] text-white/30 text-center font-mono leading-relaxed mt-4 uppercase tracking-wider">
                        One email when we launch. Your details go directly to the BOHO team. Zero spam.
                      </p>
                    </form>
                  </>
                ) : (
                  /* Success State Panel */
                  <div className="text-center flex flex-col items-center justify-center space-y-6 animate-fade-in-up relative z-20 py-4">
                    {/* Glowing flame */}
                    <div className="w-16 h-16 rounded-full flex items-center justify-center relative bg-accent-tribe/5 border border-white/10 shadow-lg">
                      <span className="text-3xl animate-pulse">🔥</span>
                    </div>
                    
                    <h3 className="text-2xl font-black text-white uppercase tracking-wider">
                      YOU&apos;RE IN, <span style={{ color: activeColor }}>{registeredName.toUpperCase()}</span>.
                    </h3>
                    
                    <p className="text-xs text-white/60 font-light leading-relaxed max-w-sm">
                      The tribe sees you. Something completely unhinged in the best possible way is coming your way. Don&apos;t go soft on us now.
                    </p>
                    
                    <div 
                      className="w-full border-t border-white/5 pt-6 font-mono text-[9px] tracking-wider uppercase leading-relaxed"
                      style={{ color: activeColor }}
                    >
                      EMAIL SENT TO {registeredEmail.toUpperCase()} • SEE YOU ON LAUNCH DAY. BE FEARLESS. BE BOHO.
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      )}
    </div>
  );
}

