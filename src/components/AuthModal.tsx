"use client";

import React, { useState } from "react";
import { useTribe } from "@/context/TribeContext";
import { X, Mail, User, Send, ShieldCheck } from "lucide-react";

export default function AuthModal() {
  const { isAuthOpen, setIsAuthOpen, loginUser, registerUser, tribe } = useTribe();
  const [isRegister, setIsRegister] = useState(false);
  
  const [username, setUsername] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [referral, setReferral] = useState("");
  
  const [error, setError] = useState("");

  if (!isAuthOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username.trim()) {
      setError("Username is required.");
      return;
    }

    if (isRegister) {
      if (!name.trim() || !email.trim()) {
        setError("Name and Email are required.");
        return;
      }
      const success = registerUser(username, name, email, referral);
      if (success) {
        setIsAuthOpen(false);
        resetForm();
      } else {
        setError("Username already exists. Choose another.");
      }
    } else {
      const success = loginUser(username);
      if (success) {
        setIsAuthOpen(false);
        resetForm();
      } else {
        setError("Username not found. Try 'kabir' or register a new one.");
      }
    }
  };

  const resetForm = () => {
    setUsername("");
    setName("");
    setEmail("");
    setReferral("");
    setError("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-none"
        onClick={() => setIsAuthOpen(false)}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-md bg-charcoal border border-white/10 rounded-3xl overflow-hidden shadow-2xl p-6 md:p-8 z-10 animate-fade-in-up">
        {/* Close Button */}
        <button
          onClick={() => setIsAuthOpen(false)}
          className="absolute top-6 right-6 text-white/50 hover:text-white/100 transition-colors"
        >
          <X size={18} />
        </button>

        {/* Logo and Tag */}
        <div className="text-center mb-8">
          <span className="font-mono text-[10px] text-accent-tribe tracking-[0.3em] uppercase block mb-1">BOHO COMMUNITY HUB</span>
          <h3 className="text-3xl font-black text-white tracking-widest uppercase">JOIN THE CLAN</h3>
          <p className="text-xs text-white/40 mt-1 font-light">Become a Bohian. Return with stories.</p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-black/40 rounded-xl p-1 mb-6 border border-white/5">
          <button
            onClick={() => { setIsRegister(false); setError(""); }}
            className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              !isRegister ? "bg-accent-tribe text-black font-black" : "text-white/55 hover:text-white"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => { setIsRegister(true); setError(""); }}
            className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
              isRegister ? "bg-accent-tribe text-black font-black" : "text-white/55 hover:text-white"
            }`}
          >
            Register
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="mb-4 p-3 bg-red-950/20 border border-red-900/30 text-red-400 rounded-xl text-xs text-center font-mono">
            {error}
          </div>
        )}

        {/* Forms */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Name & Email (Only for register) */}
          {isRegister && (
            <>
              <div>
                <label className="block text-[10px] text-white/50 uppercase tracking-widest font-mono mb-1.5 ml-1">Your Full Name</label>
                <div className="relative">
                  <User size={14} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/35" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kabir Shergill"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-white/50 uppercase tracking-widest font-mono mb-1.5 ml-1">Email Address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/35" />
                  <input
                    type="email"
                    required
                    placeholder="explorer@boho.wild"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                  />
                </div>
              </div>
            </>
          )}

          {/* Username (Both) */}
          <div>
            <label className="block text-[10px] text-white/50 uppercase tracking-widest font-mono mb-1.5 ml-1">
              {isRegister ? "Choose Username" : "Enter Username"}
            </label>
            <div className="relative">
              <User size={14} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/35" />
              <input
                type="text"
                required
                placeholder="e.g. kabir"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe font-mono"
              />
            </div>
            {!isRegister && (
              <span className="text-[10px] text-white/30 ml-1 mt-1 block">
                Pro tip: Try username <strong className="text-white/60">kabir</strong> or <strong className="text-white/60">admin</strong> to explore existing accounts.
              </span>
            )}
          </div>

          {/* Referral Code (Register Only) */}
          {isRegister && (
            <div>
              <label className="block text-[10px] text-white/50 uppercase tracking-widest font-mono mb-1.5 ml-1">Referral Code (Optional)</label>
              <div className="relative">
                <Send size={14} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/35" />
                <input
                  type="text"
                  placeholder="e.g. kabir"
                  value={referral}
                  onChange={(e) => setReferral(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe font-mono"
                />
              </div>
              <span className="text-[10px] text-white/30 ml-1 mt-1 block">Enter a friend&apos;s username to grant them 250 points and get +150 starting points for yourself.</span>
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-accent-tribe hover:bg-accent-tribe-hover py-3.5 rounded-xl text-black font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-accent-glow flex items-center justify-center gap-2 mt-6"
          >
            <ShieldCheck size={14} />
            {isRegister ? "Join Tribe" : "Unlock Portal"}
          </button>

        </form>

      </div>
    </div>
  );
}
