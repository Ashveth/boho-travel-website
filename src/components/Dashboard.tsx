"use client";

import React, { useState } from "react";
import { useTribe } from "@/context/TribeContext";
import { X, Award, MapPin, Calendar, LogOut, Copy, Check, Settings } from "lucide-react";

export default function Dashboard() {
  const { 
    isDashboardOpen, 
    setIsDashboardOpen, 
    user, 
    logoutUser, 
    setIsAdminOpen,
    tribe 
  } = useTribe();

  const [copied, setCopied] = useState(false);

  if (!isDashboardOpen || !user) return null;

  const referralLink = typeof window !== "undefined" 
    ? `${window.location.origin}/?ref=${user.username}` 
    : `https://boho.wild/?ref=${user.username}`;

  const handleCopyReferral = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const badgeIcons: { [key: string]: string } = {
    "🔥 Trailblazer": "🏔️",
    "🏕️ Camper": "🏕️",
    "🌊 River Nomad": "🌊",
    "🌧️ Monsoon Hunter": "🌧️",
    "📸 Story Collector": "📸",
    "🤝 Buddy Explorer": "🤝",
    "📢 Top Ambassador": "📢",
    "👑 Clan Chief": "👑"
  };

  const lockedBadges = [
    { title: "🏍️ Rider", desc: "Complete any Bike Expedition", icon: "🏍️" },
    { title: "🌧️ Monsoon Hunter", desc: "Complete 5 Monsoon Escapes", icon: "🌧️" },
    { title: "📸 Story Collector", desc: "Publish a story in the Bohian Wall", icon: "📸" }
  ].filter(lb => !user.badges.includes(lb.title));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-none"
        onClick={() => setIsDashboardOpen(false)}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-3xl bg-charcoal border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-[90vh] md:h-[550px] animate-fade-in-up">
        
        {/* Left Side: Avatar and stats */}
        <div className="relative w-full md:w-5/12 bg-black/40 border-r border-white/5 p-6 flex flex-col justify-between overflow-y-auto">
          
          <div className="flex flex-col items-center text-center">
            {/* Avatar Profile */}
            <div className="w-20 h-20 rounded-full border border-accent-tribe p-1 mb-4">
              <div className="w-full h-full bg-accent-bg rounded-full flex items-center justify-center font-black text-2xl text-accent-tribe">
                {user.name.charAt(0).toUpperCase()}
              </div>
            </div>

            <h3 className="text-xl font-black text-white uppercase tracking-wider mb-0.5">{user.name}</h3>
            <span className="text-[10px] text-accent-tribe font-mono font-bold tracking-widest uppercase mb-4">
              {user.username === "admin" ? "👑 CHIEF RANGER" : "⛰️ TRIBE EXPLORER"}
            </span>

            {/* Loyalty points stats */}
            <div className="grid grid-cols-2 gap-4 w-full mt-2">
              <div className="bg-black/30 border border-white/5 rounded-xl p-3 text-center">
                <span className="text-[9px] text-white/30 uppercase tracking-widest block mb-0.5 font-mono">LOYALTY POINTS</span>
                <span className="text-xl font-black text-white font-mono">{user.points}</span>
              </div>
              <div className="bg-black/30 border border-white/5 rounded-xl p-3 text-center">
                <span className="text-[9px] text-white/30 uppercase tracking-widest block mb-0.5 font-mono">EXPEDITIONS</span>
                <span className="text-xl font-black text-white font-mono">{user.completedTripsCount}</span>
              </div>
            </div>
          </div>

          {/* Referral links share box */}
          <div className="bg-black/30 border border-white/5 rounded-xl p-4 mt-6">
            <span className="text-[9px] text-accent-tribe font-bold uppercase tracking-wider block mb-1 font-mono">REFER A MATE</span>
            <p className="text-[10px] text-white/40 leading-relaxed mb-3 font-light">
              Share your invite key. Grant your mate 150 points. Earn 250 points when they book their first trail.
            </p>
            <div className="flex gap-2">
              <input
                type="text"
                readOnly
                value={referralLink}
                className="flex-1 bg-black/60 border border-white/10 rounded-lg px-2 py-1.5 text-[8px] text-white/70 font-mono focus:outline-none"
              />
              <button
                onClick={handleCopyReferral}
                className="px-2.5 py-1.5 bg-accent-tribe hover:bg-accent-tribe-hover rounded-lg text-black font-bold flex items-center justify-center"
              >
                {copied ? <Check size={12} strokeWidth={3} /> : <Copy size={12} />}
              </button>
            </div>
          </div>

          {/* Logout button */}
          <div className="mt-8 flex gap-2 w-full">
            <button
              onClick={logoutUser}
              className="flex-grow py-3 rounded-xl border border-white/10 hover:border-red-900/40 hover:bg-red-950/10 hover:text-red-400 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all duration-300"
            >
              <LogOut size={12} />
              Log Out
            </button>
            
            {user.username === "admin" && (
              <button
                onClick={() => {
                  setIsDashboardOpen(false);
                  setIsAdminOpen(true);
                }}
                className="px-3.5 py-3 rounded-xl bg-white text-black hover:bg-accent-tribe hover:text-black transition-all duration-300 flex items-center justify-center"
                title="CMS Settings"
              >
                <Settings size={14} />
              </button>
            )}
          </div>

        </div>

        {/* Right Side: Badges & booking history */}
        <div className="w-full md:w-7/12 p-6 md:p-8 overflow-y-auto flex flex-col justify-between bg-charcoal">
          
          {/* Close button */}
          <button
            onClick={() => setIsDashboardOpen(false)}
            className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>

          <div className="space-y-6">
            
            {/* Badges section */}
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-3">EARNED BADGES</h4>
              <div className="flex flex-wrap gap-2.5">
                {user.badges.map((badge) => (
                  <span
                    key={badge}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-bg border border-accent-tribe/20 text-xs font-semibold text-accent-tribe uppercase tracking-wider"
                  >
                    <span>{badgeIcons[badge] || "🏆"}</span>
                    {badge}
                  </span>
                ))}
                {lockedBadges.map((lb) => (
                  <span
                    key={lb.title}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/40 border border-white/5 text-xs font-semibold text-white/30 uppercase tracking-wider"
                    title={lb.desc}
                  >
                    <span className="grayscale opacity-30">{lb.icon}</span>
                    {lb.title} (Locked)
                  </span>
                ))}
              </div>
            </div>

            {/* Bookings Section */}
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-3">ACTIVE TRAILS</h4>
              {user.bookings && user.bookings.length > 0 ? (
                <div className="space-y-3">
                  {user.bookings.map((booking) => (
                    <div 
                      key={booking.id} 
                      className="bg-black/40 border border-white/5 rounded-2xl p-4 flex justify-between items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[8px] font-mono text-white/40">{booking.id}</span>
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                          <span className="text-[9px] font-bold text-green-400 uppercase font-mono">CONFIRMED</span>
                        </div>
                        <h5 className="text-sm font-bold text-white uppercase tracking-wider mb-1">{booking.tripTitle}</h5>
                        <div className="flex gap-3 text-[10px] text-white/40 font-light">
                          <span className="flex items-center gap-1"><Calendar size={10} /> {booking.date}</span>
                          <span className="flex items-center gap-1"><MapPin size={10} /> {booking.guests} {booking.guests === 1 ? "Guest" : "Guests"}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] text-white/30 uppercase font-mono block">PAID</span>
                        <span className="text-base font-black text-white font-mono">₹{booking.totalPrice.toFixed(0)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 bg-black/10 border border-white/5 rounded-2xl">
                  <p className="text-xs text-white/40 font-light">No active trails found. The wild is waiting.</p>
                </div>
              )}
            </div>

          </div>

          <div className="border-t border-white/5 pt-4 mt-6 text-center">
            <p className="text-[10px] text-white/30 font-mono">
              BOHO CLAN REGISTER MEMBER INDEX / UNIQUE ID: BH-{user.username.toUpperCase()}
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
