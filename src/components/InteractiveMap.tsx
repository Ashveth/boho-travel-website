"use client";

import React, { useState } from "react";
import { useTribe } from "@/context/TribeContext";
import { getTrips, Trip } from "@/utils/db";
import { MapPin, ArrowRight, Shield, Award, Clock } from "lucide-react";

interface Hotspot {
  name: string;
  x: number;
  y: number;
  tripId: string;
  tagline: string;
  labelDx?: number;
  labelDy?: number;
  textAnchor?: "start" | "middle" | "end";
}

export default function InteractiveMap() {
  const { tribe, setSelectedTripId, setIsBookingOpen } = useTribe();
  const [activeSpot, setActiveSpot] = useState<Hotspot | null>(null);
  const trips = getTrips();

  const hotspots: Hotspot[] = [
    { name: "Kalsubai Peak", x: 420, y: 170, tripId: "trip-7", tagline: "Summit the highest roof of Maharashtra", labelDx: 0, labelDy: -12, textAnchor: "middle" },
    { name: "Bhandardara Lake", x: 470, y: 190, tripId: "trip-4", tagline: "Camp on a secret island under stars", labelDx: 8, labelDy: 4, textAnchor: "start" },
    { name: "Harishchandragad", x: 450, y: 230, tripId: "trip-3", tagline: "Stand on the edge of Kokankada cliff", labelDx: 0, labelDy: 16, textAnchor: "middle" },
    { name: "Malshej Ghat", x: 410, y: 220, tripId: "trip-5", tagline: "Walk inside clouds and active waterfalls", labelDx: -8, labelDy: 4, textAnchor: "end" },
    { name: "Karjat Foothills", x: 360, y: 260, tripId: "trip-10", tagline: "Luxury ranch camping and stargazing", labelDx: -8, labelDy: -6, textAnchor: "end" },
    { name: "Kolad River", x: 330, y: 320, tripId: "trip-1", tagline: "Conquer raging Class III river rapids", labelDx: -8, labelDy: 4, textAnchor: "end" },
    { name: "Alibaug Coast", x: 290, y: 290, tripId: "trip-2", tagline: "Night kayak through glowing ocean waters", labelDx: -8, labelDy: -4, textAnchor: "end" },
    { name: "Dapoli Beaches", x: 270, y: 390, tripId: "trip-6", tagline: "Ride along scenic Konkan coastal cliffs", labelDx: 8, labelDy: 4, textAnchor: "start" },
    { name: "Bhira Forests", x: 350, y: 300, tripId: "trip-8", tagline: "Deep hike to Devkund natural blue pool", labelDx: 0, labelDy: 16, textAnchor: "middle" },
    { name: "Andharban Trail", x: 380, y: 280, tripId: "trip-9", tagline: "Trek through dark mossy forest canopies", labelDx: 8, labelDy: -4, textAnchor: "start" }
  ];

  // Helper to get trip details
  const getAssociatedTrip = (tripId: string): Trip | undefined => {
    return trips.find((t) => t.id === tripId);
  };

  const handleBookNow = (tripId: string) => {
    setSelectedTripId(tripId);
    setIsBookingOpen(true);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto rounded-3xl overflow-hidden bg-charcoal/30 border border-white/5 p-6 md:p-12">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Map Visual */}
        <div className="lg:col-span-7 flex justify-center items-center relative h-[350px] md:h-[500px] bg-black/40 rounded-2xl border border-white/5 overflow-hidden">
          
          {/* Ambient Map Glow */}
          <div className="absolute w-[200px] h-[200px] rounded-full blur-[80px] bg-accent-glow pointer-events-none opacity-40 transition-all duration-700" 
            style={{ 
              left: activeSpot ? `${activeSpot.x - 100}px` : '50%', 
              top: activeSpot ? `${activeSpot.y - 100}px` : '50%',
              transform: activeSpot ? 'none' : 'translate(-50%, -50%)'
            }} 
          />

          {/* Map Title Tag */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/70 border border-white/10 text-[10px] tracking-[0.2em] font-mono text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-tribe animate-pulse" />
            LIVE ADVENTURE HOTSPOTS
          </div>

          {/* SVG Map Canvas */}
          <svg
            viewBox="150 50 500 500"
            className="w-full h-full object-contain select-none"
          >
            {/* Real Topographic Background Map */}
            <image
              href="/sahyadri_topo_map.png"
              x="150"
              y="50"
              width="500"
              height="500"
              opacity="0.4"
              style={{ mixBlendMode: "lighten" }}
            />
            {/* Inner Mountain Ridge Path (Western Ghats Line) overlay */}
            <path
              d="M 290 120 Q 320 220 340 320 T 290 480"
              fill="none"
              stroke={tribe === "chhora" ? "rgba(212,175,55,0.2)" : "rgba(74,222,128,0.2)"}
              strokeWidth="2.5"
              strokeDasharray="4 8"
            />

            {/* Hotspots */}
            {hotspots.map((spot) => {
              const isSelected = activeSpot?.name === spot.name;
              
              // Calculate capsule dimensions dynamically based on character count
              const textWidth = spot.name.length * 4.4 + 8;
              const labelX = spot.x + (spot.labelDx || 0);
              const labelY = spot.y + (spot.labelDy || -10);
              
              let rectX = labelX - textWidth / 2;
              if (spot.textAnchor === "start") {
                rectX = labelX - 4;
              } else if (spot.textAnchor === "end") {
                rectX = labelX - textWidth + 4;
              }
              
              const rectY = labelY - 6.5;
              const hasOffset = (spot.labelDx !== 0) || (spot.labelDy !== -12 && spot.labelDy !== 0);

              return (
                <g key={spot.name} className="cursor-none group">
                  {/* Connection Line for Offset Labels */}
                  {hasOffset && (
                    <line
                      x1={spot.x}
                      y1={spot.y}
                      x2={labelX}
                      y2={labelY - 2}
                      stroke={isSelected ? (tribe === "chhora" ? "rgba(212,175,55,0.5)" : "rgba(74,222,128,0.5)") : "rgba(255,255,255,0.15)"}
                      strokeWidth="0.75"
                      strokeDasharray="2 2"
                      className="transition-all duration-300"
                    />
                  )}

                  {/* Glowing Pulse Ring */}
                  <circle
                    cx={spot.x}
                    cy={spot.y}
                    r={isSelected ? 16 : 8}
                    fill="transparent"
                    stroke={tribe === "chhora" ? "#d4af37" : "#4ade80"}
                    strokeWidth="1"
                    className="animate-ping opacity-35"
                    style={{ animationDuration: isSelected ? "1.5s" : "3s" }}
                  />

                  {/* Center Hotspot Dot */}
                  <circle
                    cx={spot.x}
                    cy={spot.y}
                    r={isSelected ? 6 : 4}
                    fill={isSelected ? (tribe === "chhora" ? "#d4af37" : "#4ade80") : "#fff"}
                    className="transition-all duration-300 shadow-lg cursor-none"
                    onMouseEnter={() => setActiveSpot(spot)}
                    onClick={() => setActiveSpot(spot)}
                  />

                  {/* Text Capsule Background */}
                  <rect
                    x={rectX}
                    y={rectY}
                    width={textWidth}
                    height={9}
                    rx={2.5}
                    ry={2.5}
                    fill="rgba(10, 10, 10, 0.85)"
                    stroke={isSelected ? (tribe === "chhora" ? "#d4af37" : "#4ade80") : "rgba(255, 255, 255, 0.08)"}
                    strokeWidth="0.75"
                    className="transition-all duration-300 pointer-events-none"
                  />

                  {/* Place Name Text Label */}
                  <text
                    x={labelX}
                    y={labelY}
                    textAnchor={spot.textAnchor || "middle"}
                    fill={isSelected ? (tribe === "chhora" ? "#d4af37" : "#4ade80") : "rgba(235, 230, 220, 0.7)"}
                    fontSize="6px"
                    fontWeight={isSelected ? "900" : "600"}
                    className="font-mono tracking-[0.18em] pointer-events-none select-none transition-all duration-300"
                  >
                    {spot.name.toUpperCase()}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right Side: Hotspot Information Card */}
        <div className="lg:col-span-5 flex flex-col justify-center h-full min-h-[350px]">
          {activeSpot ? (
            (() => {
              const trip = getAssociatedTrip(activeSpot.tripId);
              return (
                <div className="flex flex-col justify-between h-full bg-black/40 border border-white/10 rounded-2xl p-6 md:p-8 animate-fade-in-up">
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-accent-bg border border-accent-tribe/20 text-xs font-semibold text-accent-tribe uppercase tracking-wider">
                        <MapPin size={12} />
                        {activeSpot.name}
                      </span>
                      {trip && (
                        <span className="text-xs text-white/40 font-mono">
                          {trip.category}
                        </span>
                      )}
                    </div>

                    {/* Headline */}
                    <h3 className="text-2xl font-black text-white leading-tight mb-2 uppercase tracking-wide">
                      {trip ? trip.title : activeSpot.name}
                    </h3>
                    <p className="text-sm text-white/60 mb-6 font-light leading-relaxed">
                      {trip ? trip.description : activeSpot.tagline}
                    </p>

                    {/* Meta stats */}
                    {trip && (
                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="flex items-center gap-2 text-white/70">
                          <Clock size={16} className="text-accent-tribe" />
                          <span className="text-xs font-mono">{trip.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/70">
                          <Shield size={16} className="text-accent-tribe" />
                          <span className="text-xs font-mono">{trip.difficulty}</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/70">
                          <Award size={16} className="text-accent-tribe" />
                          <span className="text-xs font-mono">{trip.seatsLeft} / {trip.maxSeats} Seats Left</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Pricing and Action */}
                  <div className="border-t border-white/5 pt-6 flex items-center justify-between mt-auto">
                    {trip ? (
                      <>
                        <div className="flex flex-col">
                          <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">COST TO JOIN</span>
                          <span className="text-2xl font-black text-white">₹{trip.price}</span>
                        </div>
                        <button
                          onClick={() => handleBookNow(trip.id)}
                          className="flex items-center gap-2 bg-accent-tribe hover:bg-accent-tribe-hover text-black font-black text-xs uppercase tracking-widest px-6 py-3 rounded-full transition-all duration-300 shadow-lg shadow-accent-glow"
                        >
                          Book Adventure
                          <ArrowRight size={14} />
                        </button>
                      </>
                    ) : (
                      <p className="text-xs text-white/40">Select another glowing hotspot on the map.</p>
                    )}
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="flex flex-col justify-center items-center text-center p-8 bg-black/20 border border-white/5 rounded-2xl min-h-[350px]">
              <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white/5 border border-white/10 mb-4 animate-pulse">
                <MapPin className="text-white/40" size={24} />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wider mb-2">Explore the Wild</h3>
              <p className="text-sm text-white/40 max-w-xs font-light leading-relaxed">
                Hover or click on the glowing hotspots across the Western Ghats to trace upcoming expeditions and secret trials.
              </p>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
