"use client";

import React, { useState, useEffect, useRef } from "react";
import { useTribe } from "@/context/TribeContext";
import { getTrips, getDrops, getLeaderboard, Trip, BohoDrop, initializeDB } from "@/utils/db";

// Core Components
import PageLoader from "@/components/PageLoader";
import CustomCursor from "@/components/CustomCursor";
import TribeSelector from "@/components/TribeSelector";
import InteractiveMap from "@/components/InteractiveMap";
import AppMockup from "@/components/AppMockup";
import AuthModal from "@/components/AuthModal";
import BookingModal from "@/components/BookingModal";
import Dashboard from "@/components/Dashboard";
import AdminCMS from "@/components/AdminCMS";
import BlogSection from "@/components/BlogSection";
import CommunityFeed from "@/components/CommunityFeed";
import ScrollReveal3D from "@/components/ScrollReveal3D";

import { 
  Compass, 
  MapPin, 
  Calendar, 
  User, 
  Search, 
  SlidersHorizontal, 
  Clock, 
  Flame, 
  ChevronDown, 
  Sparkles, 
  Map, 
  LogOut, 
  CheckCircle,
  Menu,
  X,
  Plus,
  BookOpen
} from "lucide-react";

export default function Home() {
  const { 
    tribe, 
    user, 
    setIsAuthOpen, 
    setIsDashboardOpen, 
    setSelectedTripId, 
    setIsBookingOpen,
    notification,
    triggerNotification
  } = useTribe();

  // DB States
  const [trips, setTrips] = useState<Trip[]>([]);
  const [drops, setDrops] = useState<BohoDrop[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);

  // Search/Filter states for Section 5
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [durationFilter, setDurationFilter] = useState("All");
  const [sortBy, setSortBy] = useState("default");
  
  // Navigation Mobile Menu
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Tab state for social wall vs blog
  const [communityTab, setCommunityTab] = useState<"feed" | "blog">("feed");

  // Countdown timer for Section 7
  const [dropTimers, setDropTimers] = useState<{ [key: string]: string }>({});

  const searchSectionRef = useRef<HTMLDivElement>(null);
  const tribeSectionRef = useRef<HTMLDivElement>(null);

  // Initialize Data
  useEffect(() => {
    initializeDB();
    setTrips(getTrips());
    setDrops(getDrops());
    setLeaderboard(getLeaderboard());

    // Listen to updates from Booking or Admin seed additions
    const handleTripsUpdate = () => {
      setTrips(getTrips());
    };
    window.addEventListener("boho_trips_updated", handleTripsUpdate);

    return () => {
      window.removeEventListener("boho_trips_updated", handleTripsUpdate);
    };
  }, []);

  // Countdown Tick effect
  useEffect(() => {
    const interval = setInterval(() => {
      const timers: { [key: string]: string } = {};
      drops.forEach((drop) => {
        const timeDiff = new Date(drop.endsAt).getTime() - Date.now();
        if (timeDiff <= 0) {
          timers[drop.id] = "EXPIRED";
        } else {
          const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
          const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const mins = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
          const secs = Math.floor((timeDiff % (1000 * 60)) / 1000);
          timers[drop.id] = `${days > 0 ? days + "d " : ""}${hours.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
        }
      });
      setDropTimers(timers);
    }, 1000);

    return () => clearInterval(interval);
  }, [drops]);

  // Handle CTA scrolling
  const scrollToSection = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Filtered trips
  const filteredTrips = trips.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          t.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDiff = difficultyFilter === "All" || t.difficulty === difficultyFilter;
    
    let matchesDur = true;
    if (durationFilter !== "All") {
      if (durationFilter === "1 Day") matchesDur = t.duration === "1 Day";
      else if (durationFilter === "Overnight") matchesDur = t.duration.includes("Night");
      else if (durationFilter === "Multi-Day") matchesDur = t.duration.includes("Days") && !t.duration.includes("1 Night");
    }

    return matchesSearch && matchesDiff && matchesDur;
  }).sort((a, b) => {
    if (sortBy === "price-low") return a.price - b.price;
    if (sortBy === "price-high") return b.price - a.price;
    if (sortBy === "seats") return b.seatsLeft - a.seatsLeft;
    return 0; // Default ordering
  });

  const handleQuickBook = (tripId: string) => {
    setSelectedTripId(tripId);
    setIsBookingOpen(true);
  };

  const handleJoinProgram = (programName: string) => {
    if (!user) {
      setIsAuthOpen(true);
    } else {
      triggerNotification(
        "Application Received! 🏕️",
        `You have requested to join the ${programName}. A senior clan ranger will review your profile logs shortly.`
      );
    }
  };

  return (
    <div className="min-h-screen text-white relative">
      
      {/* Immersive overlays */}
      <PageLoader />
      <CustomCursor />
      
      {/* Dialog Modals */}
      <AuthModal />
      <BookingModal />
      <Dashboard />
      <AdminCMS />

      {/* Floating Global Toast notification system */}
      {notification && (
        <div className="fixed bottom-8 right-8 z-50 w-full max-w-sm bg-charcoal border border-accent-tribe/30 rounded-2xl p-4 shadow-2xl animate-fade-in-up">
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-accent-bg border border-accent-tribe/20 flex items-center justify-center text-accent-tribe mt-0.5">
              ⚡
            </div>
            <div>
              <h5 className="text-xs font-black text-white uppercase tracking-wider mb-0.5">{notification.title}</h5>
              <p className="text-[10px] text-white/50 leading-relaxed font-light">{notification.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* GLOBAL GLASS STICKY HEADER */}
      <header className="fixed top-0 left-0 w-full z-40 bg-black/40 backdrop-blur-md border-b border-white/5 px-6 md:px-12 py-4 flex justify-between items-center select-none">
        <span 
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-2xl font-black tracking-[0.2em] text-white cursor-none hover:opacity-85 text-glow"
        >
          BOHO
        </span>

        {/* Desktop nav links */}
        <nav className="hidden md:flex gap-8 text-[10px] font-mono tracking-widest uppercase font-bold text-white/60">
          <span onClick={() => scrollToSection(tribeSectionRef)} className="hover:text-accent-tribe transition-colors cursor-none">THE TRIBE</span>
          <span onClick={() => scrollToSection(searchSectionRef)} className="hover:text-accent-tribe transition-colors cursor-none">EXPEDITIONS</span>
          <a href="#map-section" className="hover:text-accent-tribe transition-colors cursor-none">LIVE MAP</a>
          <a href="#community-section" className="hover:text-accent-tribe transition-colors cursor-none">COMMUNITY FEED</a>
        </nav>

        {/* Profile dashboard access portal */}
        <div className="flex items-center gap-4">
          {user ? (
            <button
              onClick={() => setIsDashboardOpen(true)}
              className="flex items-center gap-2 border border-accent-tribe/40 bg-accent-bg text-accent-tribe px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all duration-300 hover:bg-accent-tribe hover:text-black hover:border-accent-tribe cursor-none"
            >
              <User size={10} />
              Explorer Portal ({user.username})
            </button>
          ) : (
            <button
              onClick={() => setIsAuthOpen(true)}
              className="bg-white hover:bg-accent-tribe text-black px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-widest transition-all duration-300 cursor-none"
            >
              Join Clan
            </button>
          )}

          {/* Mobile menu triggers */}
          <button 
            className="md:hidden text-white/70 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu portal */}
        {mobileMenuOpen && (
          <div className="absolute top-[64px] left-0 w-full bg-charcoal border-b border-white/5 py-6 px-8 flex flex-col gap-4 text-xs font-mono tracking-widest uppercase md:hidden animate-fade-in-up">
            <span onClick={() => { scrollToSection(tribeSectionRef); setMobileMenuOpen(false); }} className="text-white/60 hover:text-accent-tribe py-1">The Tribe</span>
            <span onClick={() => { scrollToSection(searchSectionRef); setMobileMenuOpen(false); }} className="text-white/60 hover:text-accent-tribe py-1">Expeditions</span>
            <a href="#map-section" onClick={() => setMobileMenuOpen(false)} className="text-white/60 hover:text-accent-tribe py-1">Live Map</a>
            <a href="#community-section" onClick={() => setMobileMenuOpen(false)} className="text-white/60 hover:text-accent-tribe py-1">Community Feed</a>
          </div>
        )}
      </header>

      {/* SECTION 1: CINEMATIC HERO */}
      <section className="relative w-full h-screen flex flex-col justify-center items-center text-center p-6 overflow-hidden">
        {/* Cinematic Backdrop Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-1000 z-0"
          style={{ filter: "brightness(50%) contrast(105%)" }}
        >
          <source src="/mixkit-venice-central-canal-at-night-4646-full-hd.mp4" type="video/mp4" />
        </video>
        
        {/* Radial dark glow shading */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/70 pointer-events-none z-10" />

        {/* Hero Branding */}
        <div className="relative z-20 max-w-4xl">
          <span className="font-mono text-xs md:text-sm text-accent-tribe tracking-[0.4em] uppercase block mb-6 animate-pulse">
            BOHO / CLAN INDEX 2026
          </span>

          <h1 className="text-5xl md:text-8xl font-black tracking-tight leading-none uppercase text-white mb-6 select-none font-sans">
            BORN IN THE DUST.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">RAISED BY THE WILD.</span>
          </h1>

          <p className="text-sm md:text-lg text-white/60 font-light tracking-wide max-w-lg mx-auto mb-10 leading-relaxed">
            Not every trip changes you. <br />
            <span className="font-bold text-white text-glow">This one will.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-xs tracking-widest font-black">
            <button
              onClick={() => scrollToSection(searchSectionRef)}
              className="w-full sm:w-auto bg-accent-tribe hover:bg-accent-tribe-hover text-black px-8 py-4 rounded-full transition-all duration-300 uppercase shadow-lg shadow-accent-glow cursor-none"
            >
              Explore Adventures
            </button>
            <button
              onClick={() => setIsAuthOpen(true)}
              className="w-full sm:w-auto border border-white/20 hover:border-white/50 bg-black/40 text-white px-8 py-4 rounded-full transition-all duration-300 uppercase cursor-none"
            >
              Join The Tribe
            </button>
          </div>
        </div>

        {/* Scroll indicator vector */}
        <div 
          onClick={() => scrollToSection(tribeSectionRef)}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-none select-none text-[8px] tracking-[0.3em] text-white/30 hover:text-white/60 transition-colors"
        >
          <span>SCROLL DOWN</span>
          <ChevronDown className="animate-bounce" size={14} />
        </div>
      </section>

      {/* SECTION 2: CHOOSE YOUR TRIBE */}
      <div ref={tribeSectionRef} id="tribe-selector">
        <TribeSelector />
      </div>

      {/* SECTION 3: WHY BOHO EXISTS */}
      <section className="relative w-full py-24 px-6 md:px-12 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-center">
          
          {/* Manifest Headline block */}
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block">SECTION 03 / MANIFESTO</span>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight leading-none text-glow">
              THE WORLD HAS<br /> ENOUGH TOURISTS.
            </h2>
            <p className="text-sm md:text-base text-white/50 leading-relaxed font-light pt-2">
              BOHO was built for people who take the longer road, chase hidden waterfalls, sleep beneath unfamiliar skies, and return with stories instead of souvenirs. We aren&apos;t here to check destinations off a bucket list. We are here to construct a tribe of rugged seekers.
            </p>
          </div>

          {/* Animated vertical timeline checkpoints */}
          <div className="lg:col-span-7 relative border-l border-white/10 ml-4 pl-8 space-y-10 py-2">
            {[
              { year: "2023", title: "Dust & Ignition", desc: "Launched by a collective of motorcycle riders and climbers in Sahyadri ridges. Our goal was simple: destroy tourist packaging." },
              { year: "2024", title: "Off-Grid Networks", desc: "Built the Travel Buddy Network matching travelers by personality styles, allowing campers and solo riders to share resources." },
              { year: "2025", title: "Invite Only Drops", desc: "Pioneered mid-air suspension camps and secret crater lakes explorations under zero-trace rules." },
              { year: "2026", title: "Wilderness Support Node", desc: "Integrated local emergency search rangers mapping checkpoints completely offline to keep explorers safe." }
            ].map((node, idx) => (
              <ScrollReveal3D key={idx}>
                <div className="relative group">
                  {/* Checkpoint Dot */}
                  <span className="absolute -left-[37px] top-1.5 w-4 h-4 rounded-full bg-black border-2 border-accent-tribe flex items-center justify-center transition-all duration-300 group-hover:scale-125">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-tribe" />
                  </span>
                  <span className="font-mono text-xs text-accent-tribe font-bold block mb-1">{node.year} / {node.title}</span>
                  <p className="text-xs text-white/50 font-light leading-relaxed max-w-lg">{node.desc}</p>
                </div>
              </ScrollReveal3D>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: FEATURED EXPERIENCES (HORIZONTAL SCROLL SECTORS) */}
      <section className="relative w-full py-24 px-6 overflow-hidden bg-black/25">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block mb-3">SECTION 04 / CATEGORIES</span>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 text-glow">
            SIGNATURE EXPERIENCES
          </h2>
          <p className="text-xs md:text-sm text-white/40 leading-relaxed font-light">
            Filter our database by vibe classifications: from storm-chasing monsoons to starlit marine kayaking routes.
          </p>
        </div>

        {/* Carousel Wrapper */}
        <div className="flex gap-6 overflow-x-auto pb-8 px-4 scrollbar-thin max-w-6xl mx-auto">
          {[
            { cat: "Monsoon Escapes", desc: "Trek in high fog and cascading waterfall gaps.", img: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=400&q=80" },
            { cat: "Coastal Expeditions", desc: "Beach trails, dolphin watching, and ocean cliff villas.", img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80" },
            { cat: "River Adventures", desc: "Conquer raging Class III rapids and river crossings.", img: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=400&q=80" },
            { cat: "Hidden Maharashtra", desc: "Climb ladder bolted peaks and historical ridges.", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80" },
            { cat: "Camping", desc: "Secret lakeshore camps far from light pollution.", img: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=400&q=80" },
            { cat: "Bike Expeditions", desc: "Ride coastal turns with motorcycle brothers.", img: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=400&q=80" },
            { cat: "Night Kayaking", desc: "Ocean stargazing and glowing algae tracking.", img: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=400&q=80" }
          ].map((item, idx) => (
            <div 
              key={idx}
              onClick={() => {
                setSearchQuery(item.cat);
                scrollToSection(searchSectionRef);
              }}
              className="w-[280px] h-[320px] rounded-3xl border border-white/5 overflow-hidden flex-shrink-0 relative group flex flex-col justify-end p-6 glass-panel-hover"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-all duration-700 transform group-hover:scale-110" 
                style={{ backgroundImage: `url(${item.img})`, filter: "brightness(40%)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />
              
              <div className="relative z-10">
                <span className="font-mono text-[9px] text-accent-tribe tracking-widest block uppercase font-bold mb-1">CLASSIFICATION</span>
                <h4 className="text-lg font-black text-white uppercase tracking-wider mb-2">{item.cat}</h4>
                <p className="text-[10px] text-white/50 leading-relaxed font-light">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: UPCOMING ADVENTURES (CATALOG GRID WITH FILTERS) */}
      <section ref={searchSectionRef} className="relative w-full py-24 px-6 md:px-12 border-t border-b border-white/5">
        <div className="max-w-6xl mx-auto">
          
          {/* Headline and search box */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
            <div>
              <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block mb-3">SECTION 05 / SEARCH PORTAL</span>
              <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight text-glow">
                UPCOMING EXPEDITIONS
              </h2>
            </div>

            {/* Inputs search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/35" size={16} />
              <input
                type="text"
                placeholder="Search destination, difficulty, category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-charcoal/40 border border-white/10 rounded-full py-3.5 pl-12 pr-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe cursor-none"
              />
            </div>
          </div>

          {/* Filtering bar controls */}
          <div className="flex flex-wrap gap-4 items-center bg-black/40 border border-white/5 rounded-2xl p-4 mb-8 text-[10px] font-mono uppercase tracking-wider text-white/60">
            <div className="flex items-center gap-1.5 mr-2">
              <SlidersHorizontal size={14} className="text-accent-tribe" />
              <span>Filter System:</span>
            </div>

            {/* Difficulty Filter */}
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="bg-charcoal border border-white/10 rounded-lg px-3 py-1.5 text-[9px] text-white focus:outline-none cursor-none"
            >
              <option value="All">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
              <option value="Extreme">Extreme</option>
            </select>

            {/* Duration Filter */}
            <select
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value)}
              className="bg-charcoal border border-white/10 rounded-lg px-3 py-1.5 text-[9px] text-white focus:outline-none cursor-none"
            >
              <option value="All">All Durations</option>
              <option value="1 Day">1 Day</option>
              <option value="Overnight">Overnight</option>
              <option value="Multi-Day">Multi-Day</option>
            </select>

            {/* Sorting */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-charcoal border border-white/10 rounded-lg px-3 py-1.5 text-[9px] text-white focus:outline-none cursor-none ml-auto"
            >
              <option value="default">Sort: Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="seats">Available Seats</option>
            </select>
          </div>

          {/* Catalog Grid */}
          {filteredTrips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTrips.map((trip) => (
                <ScrollReveal3D key={trip.id} className="h-full">
                  <div
                    className="bg-charcoal/30 border border-white/5 rounded-3xl overflow-hidden glass-panel-hover flex flex-col justify-between h-full"
                  >
                    <div>
                      {/* Visual with banner */}
                      <div 
                        className="w-full h-48 bg-cover bg-center relative border-b border-white/5" 
                        style={{ backgroundImage: `url(${trip.imageUrl})` }}
                      >
                        <span className="absolute top-4 left-4 bg-black/60 border border-white/10 px-3 py-1 rounded text-[8px] font-mono font-bold text-accent-tribe uppercase tracking-widest">
                          {trip.category}
                        </span>
                      </div>

                      {/* Meta Body */}
                      <div className="p-6">
                        <div className="flex gap-2 items-center text-[10px] font-mono text-white/40 mb-2 uppercase">
                          <MapPin size={10} className="text-accent-tribe" />
                          <span>{trip.location}</span>
                        </div>

                        <h3 className="text-lg font-black text-white uppercase tracking-wider mb-2 leading-tight">
                          {trip.title}
                        </h3>

                        <p className="text-[11px] text-white/50 leading-relaxed font-light mb-6">
                          {trip.description}
                        </p>

                        <div className="grid grid-cols-2 gap-4 text-[10px] font-mono text-white/60 mb-2 border-t border-white/5 pt-4">
                          <div className="flex items-center gap-1.5">
                            <Clock size={12} className="text-accent-tribe" />
                            <span>{trip.duration}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <Flame size={12} className="text-accent-tribe" />
                            <span>{trip.difficulty}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions purchase */}
                    <div className="border-t border-white/5 p-6 flex justify-between items-center bg-black/10">
                      <div className="flex flex-col">
                        <span className="text-[8px] text-white/30 font-mono uppercase tracking-widest">EXPEDITION COST</span>
                        <span className="text-lg font-black text-white font-mono">₹{trip.price}</span>
                      </div>
                      {trip.seatsLeft > 0 ? (
                        <button
                          onClick={() => handleQuickBook(trip.id)}
                          className="bg-accent-tribe hover:bg-accent-tribe-hover text-black font-black text-[9px] uppercase tracking-widest px-4 py-2.5 rounded-full transition-all duration-300 shadow-md cursor-none"
                        >
                          Quick Book
                        </button>
                      ) : (
                        <span className="text-[9px] text-red-500 font-mono font-bold uppercase tracking-wider">FULL CAPACITY</span>
                      )}
                    </div>
                  </div>
                </ScrollReveal3D>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-charcoal/10 border border-white/5 rounded-3xl">
              <p className="text-xs text-white/40 font-light">No upcoming adventures match your filter selections.</p>
            </div>
          )}

        </div>
      </section>

      {/* SECTION 6: EXPLORE MAHARASHTRA (SVG MAP) */}
      <section id="map-section" className="relative w-full py-24 px-6 md:px-12 bg-black/25">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block mb-3">SECTION 06 / GEOGRAPHICAL INDEX</span>
          <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 text-glow">
            EXPLORE SAHYADRI RANGES
          </h2>
          <p className="text-xs md:text-sm text-white/45 leading-relaxed font-light">
            Interactive coordinates map outlining current hotspots of the movement. Click hotspots to load expedition parameters.
          </p>
        </div>

        <InteractiveMap />
      </section>

      {/* SECTION 7: BOHO DROPS (URGENT SPECIAL ADVENTURES) */}
      <section className="relative w-full py-24 px-6 md:px-12 border-t border-b border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-xs text-red-500 tracking-[0.3em] uppercase block mb-3 font-bold">⚡ SECRET PROTOCOL / EXCLUSIVE ACCESS</span>
            <h2 className="text-5xl font-black text-white uppercase tracking-tight mb-4 text-glow">
              BOHO DROPS
            </h2>
            <p className="text-xs md:text-sm text-white/40 leading-relaxed font-light">
              Rare expeditions. Limited seats. No repeating catalogs. Urgency required.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {drops.map((drop) => {
              const timer = dropTimers[drop.id] || "COUNTING...";
              return (
                <div
                  key={drop.id}
                  className="bg-charcoal/30 border border-white/5 rounded-3xl overflow-hidden glass-panel-hover flex flex-col justify-between"
                >
                  <div>
                    {/* Visual */}
                    <div className="w-full h-56 bg-cover bg-center relative border-b border-white/5" style={{ backgroundImage: `url(${drop.imageUrl})` }}>
                      <span className="absolute top-4 left-4 bg-red-600 border border-red-500 text-white font-mono text-[8px] font-bold px-2 py-0.5 rounded tracking-widest uppercase animate-pulse">
                        LIVE DROP
                      </span>
                    </div>

                    <div className="p-6 md:p-8 space-y-4">
                      <div className="flex justify-between items-baseline">
                        <h3 className="text-xl font-black text-white uppercase tracking-wider">{drop.title}</h3>
                        <span className="text-[10px] text-white/30 font-mono uppercase">{drop.location}</span>
                      </div>
                      
                      <p className="text-xs text-white/50 font-light leading-relaxed">
                        {drop.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 text-xs font-mono py-2">
                        <div className="bg-black/30 border border-white/5 rounded-xl p-3 text-center">
                          <span className="text-[8px] text-white/30 block mb-0.5 uppercase">SLOTS AVAILABLE</span>
                          <span className="text-base font-bold text-red-500 animate-pulse">{drop.seatsAvailable} Seat(s) Left</span>
                        </div>
                        <div className="bg-black/30 border border-white/5 rounded-xl p-3 text-center">
                          <span className="text-[8px] text-white/30 block mb-0.5 uppercase font-bold text-red-500">EXPIRES IN</span>
                          <span className="text-base font-bold text-white tracking-widest">{timer}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/5 p-6 flex justify-between items-center bg-black/10 mt-auto">
                    <div className="flex flex-col">
                      <span className="text-[8px] text-white/30 font-mono uppercase tracking-widest">DROP PRICE</span>
                      <span className="text-lg font-black text-white font-mono">₹{drop.price}</span>
                    </div>
                    <button
                      onClick={() => handleJoinProgram(`BOHO DROP INVITE: ${drop.title}`)}
                      className="bg-red-600 hover:bg-red-700 text-white font-black text-[9px] uppercase tracking-widest px-5 py-2.5 rounded-full transition-colors cursor-none shadow-md shadow-red-950/40"
                    >
                      Request Invite
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 8 & 10: FEED & BLOG COMBINATIONS */}
      <section id="community-section" className="relative w-full py-24 px-6 md:px-12 bg-black/25">
        <div className="max-w-5xl mx-auto">
          {/* Header toggles */}
          <div className="flex bg-black/40 rounded-full p-1 mb-12 border border-white/5 max-w-md mx-auto relative z-10 text-xs font-mono uppercase tracking-wider font-bold">
            <button
              onClick={() => setCommunityTab("feed")}
              className={`flex-1 py-3 rounded-full transition-all duration-300 cursor-none flex items-center justify-center gap-1.5 ${
                communityTab === "feed" ? "bg-accent-tribe text-black font-black" : "text-white/55 hover:text-white"
              }`}
            >
              <Compass size={12} />
              Tribe Hub Feed
            </button>
            <button
              onClick={() => setCommunityTab("blog")}
              className={`flex-1 py-3 rounded-full transition-all duration-300 cursor-none flex items-center justify-center gap-1.5 ${
                communityTab === "blog" ? "bg-accent-tribe text-black font-black" : "text-white/55 hover:text-white"
              }`}
            >
              <BookOpen size={12} />
              Bohian Journal
            </button>
          </div>

          <div className="relative z-10">
            {communityTab === "feed" ? (
              <CommunityFeed />
            ) : (
              <BlogSection />
            )}
          </div>
        </div>
      </section>

      {/* SECTION 9: HALL OF BOHIANS (GAMIFIED LEADERBOARD) */}
      <section className="relative w-full py-24 px-6 md:px-12 border-t border-b border-white/5">
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block mb-3">SECTION 09 / LEADERBOARD</span>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 text-glow">
              HALL OF BOHIANS
            </h2>
            <p className="text-xs md:text-sm text-white/40 leading-relaxed font-light">
              Rangers and explorers earning badges and points by conquering Western Ghats wilderness parameters.
            </p>
          </div>

          <div className="bg-charcoal/30 border border-white/5 rounded-3xl overflow-hidden p-6 md:p-8">
            <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase block mb-4">CLAN LEADERBOARD</span>
            
            <div className="space-y-4">
              {leaderboard.map((item) => (
                <div
                  key={item.rank}
                  className="flex flex-col md:flex-row md:items-center justify-between bg-black/40 border border-white/5 rounded-2xl p-4 gap-4"
                >
                  <div className="flex items-center gap-4">
                    {/* Rank badge */}
                    <span className="w-8 h-8 rounded-full bg-accent-bg border border-accent-tribe/20 text-accent-tribe font-mono font-black text-xs flex items-center justify-center">
                      #{item.rank}
                    </span>
                    {/* Avatar */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-10 h-10 rounded-full border border-white/10 object-cover"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">{item.name}</h4>
                      <span className="text-[9px] text-white/30 font-mono uppercase tracking-widest">{item.role}</span>
                    </div>
                  </div>

                  {/* Badges unlocked */}
                  <div className="flex flex-wrap gap-1.5 items-center">
                    {item.badges.map((b: string) => (
                      <span key={b} className="text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-white/70">
                        {b}
                      </span>
                    ))}
                  </div>

                  {/* Stats info */}
                  <div className="flex gap-6 text-right text-xs font-mono uppercase ml-0 md:ml-auto">
                    <div>
                      <span className="text-[8px] text-white/30 block">TRIPS</span>
                      <span className="text-white font-bold">{item.tripsCount}</span>
                    </div>
                    <div>
                      <span className="text-[8px] text-white/30 block">POINTS</span>
                      <span className="text-accent-tribe font-black">{item.points} XP</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: COMMUNITY PROGRAMS */}
      <section className="relative w-full py-24 px-6 md:px-12 bg-black/25">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block mb-3">SECTION 10 / NETWORK</span>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight mb-4 text-glow">
              CLAN NETWORK INITIATIVES
            </h2>
            <p className="text-xs md:text-sm text-white/40 leading-relaxed font-light">
              Apply to join active network programs: from campus leads to content creation partnerships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Travel Buddy Network", desc: "Share motorcycle rides, tents, and stove resources with matched explorers.", badge: "VIBE MATCHING" },
              { title: "Volunteer Program", desc: "Aid our search & rescue operations, trail cleaning, and off-grid camping setups.", badge: "ZERO TRACE LEAD" },
              { title: "Campus Ambassador", desc: "Introduce student cohorts in colleges to weekend explorations. Earn trip commissions.", badge: "COHORT LEAD" },
              { title: "Creator Program", desc: "Document wild routes, pack lists, and drone captures. Get sponsored trips.", badge: "JOURNAL DESIGN" },
              { title: "Local Explorer Program", desc: "Showcase hidden trails in your village. Lead treks as a local coordinator.", badge: "TERRAIN LEAD" }
            ].map((p, idx) => (
              <div
                key={idx}
                className="bg-charcoal/30 border border-white/5 rounded-3xl p-6 flex flex-col justify-between glass-panel-hover"
              >
                <div>
                  <span className="font-mono text-[8px] text-accent-tribe font-bold border border-accent-tribe/20 px-2 py-0.5 rounded bg-accent-bg block w-fit mb-4">
                    {p.badge}
                  </span>
                  <h3 className="text-base font-black text-white uppercase tracking-wider mb-2">{p.title}</h3>
                  <p className="text-[11px] text-white/45 leading-relaxed font-light mb-6">
                    {p.desc}
                  </p>
                </div>

                <button
                  onClick={() => handleJoinProgram(p.title)}
                  className="w-full bg-white/5 hover:bg-accent-tribe hover:text-black py-2.5 rounded-xl text-white font-bold text-[10px] uppercase tracking-wider border border-white/10 hover:border-transparent transition-all duration-300 cursor-none"
                >
                  Apply to join
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: COMPANION APP */}
      <section className="relative w-full py-24 px-6 overflow-hidden border-t border-b border-white/5 bg-black/25">
        <AppMockup />
      </section>

      {/* SECTION 12: FINAL CTA */}
      <section className="relative w-full h-[90vh] flex flex-col justify-center items-center text-center p-6 overflow-hidden select-none">
        
        {/* Campfire Visual Backdrop */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-1000 scale-105"
          style={{ 
            backgroundImage: `url(https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1920&q=80)`,
            filter: "brightness(30%) contrast(105%)"
          }}
        />

        {/* Shading */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] pointer-events-none" />

        <div className="relative z-10 max-w-2xl">
          <span className="font-mono text-xs text-accent-tribe tracking-[0.3em] uppercase block mb-4 animate-pulse">
            BOHO MOVEMENT PROTOCOL
          </span>
          <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tight leading-none mb-6">
            THE WILD IS CALLING.
          </h2>
          <p className="text-sm md:text-base text-white/50 font-light leading-relaxed tracking-wide max-w-md mx-auto mb-10">
            Your next story begins where the road ends. Become a registered Bohian and unlock Sahyadri coordinates.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-xs tracking-widest font-black">
            <button
              onClick={() => setIsAuthOpen(true)}
              className="w-full sm:w-auto bg-accent-tribe hover:bg-accent-tribe-hover text-black px-8 py-4 rounded-full transition-all duration-300 uppercase shadow-lg shadow-accent-glow cursor-none"
            >
              Join BOHO
            </button>
            <button
              onClick={() => scrollToSection(searchSectionRef)}
              className="w-full sm:w-auto border border-white/20 hover:border-white/50 bg-black/40 text-white px-8 py-4 rounded-full transition-all duration-300 uppercase cursor-none"
            >
              Explore Adventures
            </button>
          </div>
        </div>
      </section>

      {/* GLOBAL FOOTER */}
      <footer className="bg-black/80 border-t border-white/5 py-12 px-6 md:px-12 text-center md:text-left select-none">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-black tracking-[0.2em] text-white text-glow mb-4">BOHO</h3>
            <p className="text-[10px] text-white/40 leading-relaxed font-light uppercase tracking-wider">
              Born in the dust. <br />
              Raised by the wild. <br />
              Sahyadri search rangers network est. 2026.
            </p>
          </div>

          <div className="text-[10px] font-mono tracking-widest uppercase space-y-2">
            <span className="block text-white/30 text-[9px] mb-2 font-bold">DIRECTORY</span>
            <span onClick={() => scrollToSection(tribeSectionRef)} className="block text-white/60 hover:text-accent-tribe transition-colors cursor-none">THE TRIBE</span>
            <span onClick={() => scrollToSection(searchSectionRef)} className="block text-white/60 hover:text-accent-tribe transition-colors cursor-none">EXPEDITIONS</span>
            <a href="#map-section" className="block text-white/60 hover:text-accent-tribe transition-colors cursor-none">COORDINATE MAP</a>
          </div>

          <div className="text-[10px] font-mono tracking-widest uppercase space-y-2">
            <span className="block text-white/30 text-[9px] mb-2 font-bold">RESOURCES</span>
            <span onClick={() => setIsAuthOpen(true)} className="block text-white/60 hover:text-accent-tribe transition-colors cursor-none">AUTHENTICATE HUB</span>
            <span onClick={() => {
              if (user) setIsDashboardOpen(true);
              else setIsAuthOpen(true);
            }} className="block text-white/60 hover:text-accent-tribe transition-colors cursor-none">EXPLORER PROFILE</span>
          </div>

          <div>
            <span className="block text-white/30 text-[9px] font-mono tracking-widest uppercase mb-3 font-bold">CLAN NEWSLETTER</span>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email address..."
                className="bg-charcoal border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe flex-1 cursor-none"
              />
              <button 
                onClick={() => triggerNotification("Subscribed!", "You have joined the BOHO weekly briefing catalog.")}
                className="px-3 py-2 bg-accent-tribe hover:bg-accent-tribe-hover text-black rounded-xl text-[10px] font-black uppercase tracking-wider transition-colors cursor-none"
              >
                Join
              </button>
            </div>
            <span className="text-[8px] text-white/30 block mt-2 font-light">Zero spam. Briefing logs dispatched every Thursday sunset.</span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto border-t border-white/5 pt-8 mt-8 flex flex-col md:flex-row justify-between items-center text-[9px] font-mono text-white/30 tracking-widest uppercase gap-4">
          <span>&copy; 2026 BOHO WILD MOVEMENT. ALL RIGHTS REGISTERED.</span>
          <div className="flex gap-4">
            <span>ZERO TRACE POLICY</span>
            <span>Ranger briefing docs</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
