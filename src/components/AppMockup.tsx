"use client";

import React, { useState, useEffect } from "react";
import { MessageSquare, ShieldAlert, Sparkles, Map, Bell, ArrowRight } from "lucide-react";
import { useTribe } from "@/context/TribeContext";

type ScreenType = "chat" | "sos" | "discover" | "matches";

export default function AppMockup() {
  const { tribe } = useTribe();
  const [activeScreen, setActiveScreen] = useState<ScreenType>("chat");

  const features = [
    {
      id: "chat" as ScreenType,
      icon: MessageSquare,
      title: "Real-time Tribe Chat",
      desc: "Connect with trip members before the journey begins. Sync coordinates and packing lists."
    },
    {
      id: "sos" as ScreenType,
      icon: ShieldAlert,
      title: "Emergency SOS Support",
      desc: "Offline backup trackers and a direct line to our local search and rescue team."
    },
    {
      id: "discover" as ScreenType,
      icon: Map,
      title: "Discover Secret Drops",
      desc: "Instant push notifications for invite-only drops and flash adventure slots."
    },
    {
      id: "matches" as ScreenType,
      icon: Sparkles,
      title: "Travel Buddy Matcher",
      desc: "Match with explorers in your region sharing similar travel vibes and trail ratings."
    }
  ];

  // Auto-scroll chats simulation
  const [chatMessages, setChatMessages] = useState([
    { user: "Kabir", text: "Got the rain cover for the bikes. Weather looks misty!", time: "10:24 AM" },
    { user: "Riya", text: "Is the meeting point still Kalwa Toll Plaza?", time: "10:26 AM" }
  ]);

  useEffect(() => {
    if (activeScreen !== "chat") return;
    
    const extraMessages = [
      { user: "Dev", text: "Yes! 5:30 AM sharp. Don't be late guys", time: "10:27 AM" },
      { user: "Ishaan", text: "Rafting guides confirmed the rapids are at Level 3 today! 🌊", time: "10:30 AM" },
      { user: "Ananya", text: "Just packed my camera. Ready to capture everything!", time: "10:32 AM" }
    ];

    let timer: NodeJS.Timeout;
    let idx = 0;

    const addMessage = () => {
      if (idx < extraMessages.length) {
        setChatMessages((prev) => [...prev, extraMessages[idx]]);
        idx++;
        timer = setTimeout(addMessage, 3000);
      }
    };

    timer = setTimeout(addMessage, 2000);
    return () => clearTimeout(timer);
  }, [activeScreen]);

  return (
    <div className="relative w-full max-w-5xl mx-auto py-16 px-4">
      
      {/* Title */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block mb-3">SECTION 11 / MOBILE COMPANION</span>
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 text-glow">
          BOHO MOBILE APP
        </h2>
        <p className="text-sm md:text-base text-white/50 font-light leading-relaxed">
          The trail doesn&apos;t stop where signal ends. Stay connected with the tribe, track checkpoints offline, and access secret adventure drops.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: App Features list */}
        <div className="lg:col-span-6 flex flex-col gap-6 order-2 lg:order-1">
          {features.map((feat) => {
            const isSelected = activeScreen === feat.id;
            const Icon = feat.icon;

            return (
              <div
                key={feat.id}
                onClick={() => setActiveScreen(feat.id)}
                className={`flex gap-4 p-5 rounded-2xl border transition-all duration-300 ${
                  isSelected
                    ? "bg-accent-bg border-accent-tribe/30 shadow-lg shadow-accent-glow"
                    : "bg-charcoal/10 border-white/5 hover:border-white/10"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border transition-colors duration-300 ${
                  isSelected ? "bg-accent-tribe text-black border-accent-tribe" : "bg-black/40 border-white/10 text-white/60"
                }`}>
                  <Icon size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-white mb-1 uppercase tracking-wider flex items-center gap-2">
                    {feat.title}
                    {isSelected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-tribe animate-ping" />
                    )}
                  </h3>
                  <p className="text-xs text-white/40 leading-relaxed font-light">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Phone Device Graphic mockup */}
        <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
          <div className="relative w-[300px] h-[600px] rounded-[48px] border-[6px] border-[#1f1f1f] bg-black shadow-2xl p-2.5 overflow-hidden flex flex-col">
            
            {/* Phone Speaker Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-[#1f1f1f] rounded-b-2xl z-30 flex justify-center items-center">
              <div className="w-12 h-1 bg-black rounded-full" />
            </div>

            {/* Inner Screen Canvas */}
            <div className="relative flex-1 rounded-[38px] overflow-hidden flex flex-col bg-[#050505] p-4 pt-8">
              
              {/* App Status bar */}
              <div className="flex justify-between items-center text-[9px] font-mono text-white/40 mb-3 px-2">
                <span>05:30 AM</span>
                <span className="flex items-center gap-1">
                  <Bell size={8} />
                  3G / Off-Grid
                </span>
              </div>

              {/* Screen Contents depending on active Tab */}
              <div className="flex-1 flex flex-col overflow-hidden">
                {activeScreen === "chat" && (
                  <div className="flex-grow flex flex-col h-full justify-between">
                    {/* Chat Header */}
                    <div className="pb-2 border-b border-white/5 mb-2">
                      <h4 className="text-[10px] tracking-widest font-mono text-accent-tribe uppercase">GROUP: KOLAD RAPIDS</h4>
                      <span className="text-[8px] text-white/30">12 Clan Members Online</span>
                    </div>
                    {/* Chat Messages */}
                    <div className="flex-grow overflow-y-auto space-y-3 pr-1 text-[10px] scrollbar-thin">
                      {chatMessages.map((msg, idx) => (
                        <div key={idx} className="bg-white/5 border border-white/5 rounded-xl p-2.5">
                          <div className="flex justify-between text-[8px] font-bold text-white/60 mb-0.5 uppercase">
                            <span>{msg.user}</span>
                            <span className="font-mono text-white/30">{msg.time}</span>
                          </div>
                          <p className="text-white/80 font-light leading-relaxed">{msg.text}</p>
                        </div>
                      ))}
                    </div>
                    {/* Input Field */}
                    <div className="mt-2 pt-2 border-t border-white/5">
                      <div className="w-full bg-white/5 border border-white/10 rounded-full px-3 py-2 text-[9px] text-white/40 flex items-center justify-between">
                        <span>Type message...</span>
                        <ArrowRight size={10} className="text-accent-tribe" />
                      </div>
                    </div>
                  </div>
                )}

                {activeScreen === "sos" && (
                  <div className="flex-grow flex flex-col justify-center items-center text-center p-2">
                    <div className="w-24 h-24 rounded-full bg-red-600/10 border-2 border-red-600 flex items-center justify-center mb-6 animate-pulse">
                      <ShieldAlert size={44} className="text-red-500" />
                    </div>
                    <h4 className="text-xs font-black text-white uppercase tracking-wider mb-1">EMERGENCY SOS BEACON</h4>
                    <p className="text-[9px] text-white/40 max-w-[180px] mb-4 leading-normal">
                      Click to activate your emergency beacon. It transmits offline grid coordinates to rangers.
                    </p>
                    <div className="bg-red-950/20 border border-red-900/30 rounded-xl p-3 font-mono text-[8px] text-red-400 w-full text-center">
                      LAT: 19.3820° N <br />
                      LON: 73.7194° E <br />
                      SAT LINK: WAITING...
                    </div>
                  </div>
                )}

                {activeScreen === "discover" && (
                  <div className="flex-grow flex flex-col h-full justify-between">
                    <div>
                      <div className="pb-2 border-b border-white/5 mb-3">
                        <h4 className="text-[10px] tracking-widest font-mono text-accent-tribe uppercase">EXCLUSIVE BOHO DROPS</h4>
                        <span className="text-[8px] text-white/30">Secret Invitations</span>
                      </div>
                      <div className="rounded-xl overflow-hidden border border-white/10 bg-black/40">
                        <div className="h-20 bg-cover bg-center" style={{ backgroundImage: `url(https://images.unsplash.com/photo-1533240332313-0db49b439ad3?auto=format&fit=crop&w=300&q=80)` }} />
                        <div className="p-2.5">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[9px] font-bold text-white">Silent Valley Summit</span>
                            <span className="text-[8px] font-mono text-red-500 font-bold bg-red-500/10 px-1 rounded">2 Left!</span>
                          </div>
                          <p className="text-[8px] text-white/40 leading-normal mb-2">Suspension camp 200ft in the air inside Sandhan Gorge.</p>
                        </div>
                      </div>
                    </div>
                    <button className="w-full bg-accent-tribe py-2 rounded-full text-black font-black text-[9px] uppercase tracking-wider">
                      Apply Invite
                    </button>
                  </div>
                )}

                {activeScreen === "matches" && (
                  <div className="flex-grow flex flex-col h-full justify-between">
                    <div className="pb-2 border-b border-white/5 mb-3">
                      <h4 className="text-[10px] tracking-widest font-mono text-accent-tribe uppercase">TRAVELLER MATCHING</h4>
                      <span className="text-[8px] text-white/30">Shared Vibe Match</span>
                    </div>
                    <div className="flex-grow flex flex-col justify-center items-center text-center">
                      <div className="relative w-20 h-20 rounded-full border border-accent-tribe p-1 mb-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80" alt="Avatar" className="w-full h-full rounded-full object-cover" />
                        <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-accent-tribe text-black font-bold text-[8px] flex items-center justify-center border-2 border-black">94%</span>
                      </div>
                      <h4 className="text-[11px] font-bold text-white uppercase">Kabir Shergill</h4>
                      <span className="text-[8px] text-white/40 font-mono mb-2">VIBE: RUGGED RIDER</span>
                      <p className="text-[8px] text-white/50 max-w-[150px] leading-normal mb-3">Looking for buddy to ride to Harishchandragad this weekend.</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-white/5 border border-white/10 py-1.5 rounded-full text-white font-bold text-[8px] uppercase">Skip</button>
                      <button className="flex-1 bg-accent-tribe py-1.5 rounded-full text-black font-black text-[8px] uppercase">Connect</button>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom Nav Bar mockup */}
              <div className="border-t border-white/5 pt-2 mt-auto grid grid-cols-4 gap-1 text-center">
                {(["chat", "sos", "discover", "matches"] as ScreenType[]).map((scr) => {
                  const isActive = activeScreen === scr;
                  return (
                    <button
                      key={scr}
                      onClick={() => setActiveScreen(scr)}
                      className={`text-[8px] font-mono uppercase tracking-wider flex flex-col items-center gap-0.5 ${
                        isActive ? "text-accent-tribe font-bold" : "text-white/30"
                      }`}
                    >
                      <span className={`w-1 h-1 rounded-full ${isActive ? "bg-accent-tribe" : "bg-transparent"} mb-0.5`} />
                      {scr}
                    </button>
                  );
                })}
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
