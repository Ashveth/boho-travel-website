"use client";

import React, { useState, useEffect } from "react";
import { useTribe } from "@/context/TribeContext";
import { getTrips, addTrip, Trip } from "@/utils/db";
import { X, Plus, Calendar, Settings, Trash, AlertTriangle, ShieldCheck, MapPin } from "lucide-react";

export default function AdminCMS() {
  const { isAdminOpen, setIsAdminOpen, user, triggerNotification, tribe } = useTribe();
  const [trips, setTrips] = useState<Trip[]>([]);
  
  // Form states
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Monsoon Escapes");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [duration, setDuration] = useState("1 Day");
  const [difficulty, setDifficulty] = useState<"Easy" | "Moderate" | "Challenging" | "Extreme">("Moderate");
  const [price, setPrice] = useState(1999);
  const [maxSeats, setMaxSeats] = useState(20);
  const [datesText, setDatesText] = useState("July 12, 2026; July 19, 2026");

  // Load bookings from all users
  const [allBookings, setAllBookings] = useState<any[]>([]);

  useEffect(() => {
    if (isAdminOpen) {
      setTrips(getTrips());
      
      // Collect bookings from all users
      const users = JSON.parse(localStorage.getItem("boho_users") || "{}");
      const list: any[] = [];
      Object.keys(users).forEach((username) => {
        const u = users[username];
        if (u.bookings && u.bookings.length > 0) {
          u.bookings.forEach((b: any) => {
            list.push({
              ...b,
              userEmail: u.email,
              userName: u.name,
              userUsername: u.username
            });
          });
        }
      });
      // Sort bookings by date booked (simulate descending order)
      setAllBookings(list);
    }
  }, [isAdminOpen]);

  if (!isAdminOpen || !user || user.username !== "admin") return null;

  const handleCreateTrip = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !location.trim() || !description.trim()) {
      alert("Please fill in all primary fields.");
      return;
    }

    const parsedDates = datesText
      .split(";")
      .map((d) => d.trim())
      .filter((d) => d.length > 0);

    const tripPayload = {
      title,
      category,
      location,
      description,
      imageUrl: imageUrl.trim() || "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
      dates: parsedDates.length > 0 ? parsedDates : ["July 12, 2026"],
      duration,
      difficulty,
      price: Number(price),
      maxSeats: Number(maxSeats),
      highlights: ["Experienced Wilderness Guide", "Safety briefings & gear", "Local food included"]
    };

    const newTrip = addTrip(tripPayload);
    setTrips(getTrips());
    triggerNotification("Adventure Seeded! 🏕️", `Successfully created new package: ${newTrip.title}.`);

    // Reset Form
    setTitle("");
    setLocation("");
    setDescription("");
    setImageUrl("");
    setPrice(1999);
    setMaxSeats(20);
    setDatesText("July 12, 2026; July 19, 2026");
  };

  const handleDeleteTrip = (tripId: string) => {
    if (confirm("Are you sure you want to delete this trip list item? This cannot be undone.")) {
      const currentTrips = JSON.parse(localStorage.getItem("boho_trips") || "[]");
      const filtered = currentTrips.filter((t: Trip) => t.id !== tripId);
      localStorage.setItem("boho_trips", JSON.stringify(filtered));
      setTrips(filtered);
      window.dispatchEvent(new Event("boho_trips_updated"));
      triggerNotification("Adventure Deleted", "Trip listing removed from active directory.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-none"
        onClick={() => setIsAdminOpen(false)}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-charcoal border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col h-[90vh] animate-fade-in-up">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5 bg-black/20">
          <div className="flex items-center gap-2">
            <Settings className="text-accent-tribe" size={18} />
            <h3 className="text-lg font-black text-white uppercase tracking-wider">CHIEF RANGER PORTAL / CMS</h3>
          </div>
          <button
            onClick={() => setIsAdminOpen(false)}
            className="text-white/40 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Inner Content Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          
          {/* Left Form: Add Trip */}
          <div className="lg:col-span-5 p-6 border-r border-white/5 overflow-y-auto bg-black/10">
            <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-1.5 mb-4">
              <Plus size={14} className="text-accent-tribe" />
              Seed New Adventure
            </h4>

            <form onSubmit={handleCreateTrip} className="space-y-4 text-xs">
              
              <div>
                <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Trip Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Bhandardara Fireflies Ride"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-accent-tribe font-mono"
                  >
                    <option value="Monsoon Escapes">Monsoon Escapes</option>
                    <option value="Coastal Expeditions">Coastal Expeditions</option>
                    <option value="River Adventures">River Adventures</option>
                    <option value="Hidden Maharashtra">Hidden Maharashtra</option>
                    <option value="Camping">Camping</option>
                    <option value="Bike Expeditions">Bike Expeditions</option>
                    <option value="Night Kayaking">Night Kayaking</option>
                    <option value="Weekend Getaways">Weekend Getaways</option>
                    <option value="Forest Trails">Forest Trails</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Location Details</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bhandardara, MH"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Description Brief</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Describe the adventure brief..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-charcoal border border-white/10 rounded-xl py-2 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe"
                />
              </div>

              <div>
                <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Cover Image URL</label>
                <input
                  type="text"
                  placeholder="Paste high-res photographic URL..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe font-mono text-[10px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Duration</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2 Days, 1 Night"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-accent-tribe"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Difficulty</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value as any)}
                    className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-accent-tribe"
                  >
                    <option value="Easy">Easy</option>
                    <option value="Moderate">Moderate</option>
                    <option value="Challenging">Challenging</option>
                    <option value="Extreme">Extreme</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-accent-tribe font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Max Seats Capacity</label>
                  <input
                    type="number"
                    required
                    value={maxSeats}
                    onChange={(e) => setMaxSeats(Number(e.target.value))}
                    className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-accent-tribe font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-white/40 uppercase tracking-widest font-mono mb-1">Available Dates (semicolon separated)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. July 12, 2026; July 19, 2026"
                  value={datesText}
                  onChange={(e) => setDatesText(e.target.value)}
                  className="w-full bg-charcoal border border-white/10 rounded-xl py-2.5 px-3 text-white focus:outline-none focus:border-accent-tribe font-mono"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-accent-tribe hover:bg-accent-tribe-hover py-3 rounded-xl text-black font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-accent-glow flex items-center justify-center gap-2 mt-4"
              >
                <Plus size={14} />
                Publish Expedition
              </button>

            </form>
          </div>

          {/* Right Lists: Manage trips and view bookings */}
          <div className="lg:col-span-7 flex flex-col overflow-y-auto">
            
            {/* Top Table: Active Users Bookings */}
            <div className="p-6 border-b border-white/5">
              <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-1.5 mb-4">
                <ShieldCheck size={14} className="text-accent-tribe" />
                Active Tribe Bookings ({allBookings.length})
              </h4>
              {allBookings.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-[10px] text-white/60">
                    <thead>
                      <tr className="border-b border-white/10 text-white/40 font-mono">
                        <th className="py-2">ID / Date</th>
                        <th className="py-2">Explorer</th>
                        <th className="py-2">Trip</th>
                        <th className="py-2 text-right">Total Price</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {allBookings.map((b) => (
                        <tr key={b.id}>
                          <td className="py-3">
                            <span className="font-mono text-white block">{b.id}</span>
                            <span className="text-[8px] text-white/30 font-mono">{b.bookingDate}</span>
                          </td>
                          <td className="py-3">
                            <span className="font-bold text-white block uppercase tracking-wider">{b.userName}</span>
                            <span className="text-[8px] text-white/30 font-mono">{b.userEmail}</span>
                          </td>
                          <td className="py-3 font-medium text-white">{b.tripTitle} ({b.guests}x)</td>
                          <td className="py-3 text-right font-mono text-white font-bold">₹{b.totalPrice.toFixed(0)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-6 bg-black/20 rounded-xl border border-white/5">
                  <p className="text-xs text-white/30 font-light">No bookings have been logged yet.</p>
                </div>
              )}
            </div>

            {/* Bottom Table: Manage Trips list */}
            <div className="p-6">
              <h4 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-1.5 mb-4">
                <AlertTriangle size={14} className="text-accent-tribe" />
                Adventures Catalog ({trips.length})
              </h4>
              <div className="space-y-3">
                {trips.map((t) => (
                  <div key={t.id} className="flex justify-between items-center bg-black/30 border border-white/5 rounded-2xl p-4">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-cover bg-center border border-white/5 rounded-xl flex-shrink-0" style={{ backgroundImage: `url(${t.imageUrl})` }} />
                      <div>
                        <h5 className="text-xs font-bold text-white uppercase tracking-wider">{t.title}</h5>
                        <div className="flex gap-2.5 text-[8px] font-mono text-white/40 mt-1">
                          <span className="flex items-center gap-0.5"><MapPin size={8} /> {t.location}</span>
                          <span>₹{t.price}</span>
                          <span>{t.seatsLeft} / {t.maxSeats} SEATS LEFT</span>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteTrip(t.id)}
                      className="p-2.5 rounded-lg border border-white/10 hover:border-red-900/50 hover:bg-red-950/20 text-red-500 hover:text-red-400 transition-all"
                    >
                      <Trash size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
