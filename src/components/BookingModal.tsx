"use client";

import React, { useState, useEffect } from "react";
import { useTribe } from "@/context/TribeContext";
import { getTrips, Trip } from "@/utils/db";
import { X, Calendar, Users, Ticket, CreditCard, ShieldCheck } from "lucide-react";
import confetti from "canvas-confetti";

export default function BookingModal() {
  const { 
    isBookingOpen, 
    setIsBookingOpen, 
    selectedTripId, 
    user, 
    setIsAuthOpen, 
    bookTrip,
    tribe 
  } = useTribe();

  const [trip, setTrip] = useState<Trip | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [guests, setGuests] = useState(1);
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  
  // Payment states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle");

  // Fetch associated trip details on open
  useEffect(() => {
    if (selectedTripId) {
      const trips = getTrips();
      const currentTrip = trips.find((t) => t.id === selectedTripId) || null;
      setTrip(currentTrip);
      if (currentTrip && currentTrip.dates && currentTrip.dates.length > 0) {
        setSelectedDate(currentTrip.dates[0]);
      } else {
        // Fallback dates
        setSelectedDate("July 12, 2026");
      }
    }
  }, [selectedTripId, isBookingOpen]);

  // If booking modal is open but user is not logged in, close booking and open auth
  useEffect(() => {
    if (isBookingOpen && !user) {
      setIsBookingOpen(false);
      setIsAuthOpen(true);
    }
  }, [isBookingOpen, user, setIsBookingOpen, setIsAuthOpen]);

  if (!isBookingOpen || !trip || !user) return null;

  const handleApplyCoupon = () => {
    setCouponError("");
    setCouponSuccess("");
    const code = coupon.trim().toUpperCase();

    if (code === "BOHO20") {
      setDiscount(0.20); // 20% discount
      setCouponSuccess("BOHO20 applied! 20% discount added.");
    } else if (code === "WILD30") {
      setDiscount(0.30); // 30% discount
      setCouponSuccess("WILD30 applied! 30% discount added.");
    } else {
      setCouponError("Invalid coupon code.");
      setDiscount(0);
    }
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentStatus === "processing") return;

    if (cardNumber.replace(/\s/g, "").length < 16) {
      alert("Please enter a valid credit card number.");
      return;
    }

    setPaymentStatus("processing");

    // Simulate payment call to Stripe
    setTimeout(() => {
      const success = bookTrip(
        trip.id,
        trip.title,
        trip.price * (1 - discount),
        selectedDate,
        guests
      );

      if (success) {
        setPaymentStatus("success");
        
        // Confetti explosion
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: tribe === "chhora" ? ["#d4af37", "#ffffff", "#000000"] : ["#4ade80", "#ffffff", "#000000"]
        });

        // Close after a brief window to show success checkmark
        setTimeout(() => {
          setIsBookingOpen(false);
          setPaymentStatus("idle");
          // Reset fields
          setGuests(1);
          setCoupon("");
          setDiscount(0);
          setCardNumber("");
          setCardExpiry("");
          setCardCvv("");
          setCouponSuccess("");
        }, 2000);
      } else {
        setPaymentStatus("error");
      }
    }, 2500);
  };

  const subtotal = trip.price * guests;
  const discountAmount = subtotal * discount;
  const grandTotal = subtotal - discountAmount;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-none"
        onClick={() => { if (paymentStatus !== "processing") setIsBookingOpen(false); }}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-charcoal border border-white/10 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row h-[90vh] md:h-auto max-h-[600px] animate-fade-in-up">
        
        {/* Left Side: Trip Details Summary */}
        <div className="relative w-full md:w-5/12 bg-black/50 border-r border-white/5 p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            <span className="font-mono text-[9px] text-accent-tribe tracking-widest uppercase block mb-1">YOUR EXPEDITION</span>
            <h3 className="text-xl font-black text-white uppercase tracking-wider mb-2">{trip.title}</h3>
            <span className="text-[10px] text-white/40 font-mono block mb-4 uppercase">{trip.location}</span>
            
            {/* Visual */}
            <div 
              className="w-full h-32 rounded-xl bg-cover bg-center border border-white/5 mb-4" 
              style={{ backgroundImage: `url(${trip.imageUrl})` }}
            />
            
            {/* Details list */}
            <ul className="space-y-2 text-xs text-white/60 font-light">
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Duration</span>
                <span className="font-mono text-white">{trip.duration}</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-1">
                <span>Difficulty</span>
                <span className="font-mono text-white">{trip.difficulty}</span>
              </li>
              <li className="flex justify-between">
                <span>Price (per head)</span>
                <span className="font-mono text-white">₹{trip.price}</span>
              </li>
            </ul>
          </div>

          {/* Pricing summary */}
          <div className="border-t border-white/5 pt-4 mt-6">
            <div className="flex justify-between text-xs text-white/45 mb-1.5 font-light">
              <span>Subtotal:</span>
              <span className="font-mono">₹{subtotal}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-xs text-green-400 mb-1.5 font-light">
                <span>Discount:</span>
                <span className="font-mono">-₹{discountAmount.toFixed(0)}</span>
              </div>
            )}
            <div className="flex justify-between items-baseline mt-2">
              <span className="text-xs font-bold text-white uppercase tracking-wider">Grand Total:</span>
              <span className="text-2xl font-black text-white font-mono">₹{grandTotal.toFixed(0)}</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form Inputs and Stripe simulation */}
        <div className="relative w-full md:w-7/12 p-6 md:p-8 overflow-y-auto flex flex-col justify-between bg-charcoal">
          
          {/* Close button */}
          <button
            onClick={() => { if (paymentStatus !== "processing") setIsBookingOpen(false); }}
            className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>

          {paymentStatus === "processing" ? (
            <div className="flex-1 flex flex-col justify-center items-center text-center py-12">
              <div className="w-12 h-12 rounded-full border-t-2 border-accent-tribe border-r-2 border-transparent animate-spin mb-4" />
              <h4 className="text-sm font-black text-white uppercase tracking-widest">SECURE TRANSACTION</h4>
              <p className="text-xs text-white/40 max-w-[200px] mt-1 font-light leading-relaxed">
                Stripe is securely authorizing payment information. Do not refresh or close.
              </p>
            </div>
          ) : paymentStatus === "success" ? (
            <div className="flex-grow flex flex-col justify-center items-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-green-500/10 border-2 border-green-500 flex items-center justify-center mb-4">
                <ShieldCheck size={28} className="text-green-400" />
              </div>
              <h4 className="text-sm font-black text-white uppercase tracking-widest">EXPEDITION CONFIRMED</h4>
              <p className="text-xs text-white/40 max-w-[200px] mt-1 font-light leading-relaxed">
                Welcome to the Clan! Receipt and briefing document sent to {user.email}.
              </p>
            </div>
          ) : (
            <form onSubmit={handlePayment} className="space-y-4 flex-grow flex flex-col justify-between">
              
              {/* Form Input fields */}
              <div className="space-y-4">
                <h4 className="text-xs font-black text-white uppercase tracking-widest border-b border-white/5 pb-2 mb-4">REGISTRATION FORM</h4>

                {/* Date select */}
                <div>
                  <label className="block text-[10px] text-white/50 uppercase tracking-widest font-mono mb-1">Select Dates</label>
                  <div className="relative">
                    <Calendar size={14} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/35" />
                    <select
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-xs text-white focus:outline-none focus:border-accent-tribe appearance-none font-mono"
                    >
                      {trip.dates && trip.dates.length > 0 ? (
                        trip.dates.map((date) => (
                          <option key={date} value={date} className="bg-charcoal text-white">{date}</option>
                        ))
                      ) : (
                        <option value="July 12, 2026" className="bg-charcoal text-white">July 12, 2026</option>
                      )}
                    </select>
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block text-[10px] text-white/50 uppercase tracking-widest font-mono mb-1">Number of Explorers</label>
                  <div className="relative">
                    <Users size={14} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/35" />
                    <select
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-xs text-white focus:outline-none focus:border-accent-tribe appearance-none font-mono"
                    >
                      {Array.from({ length: Math.min(6, trip.seatsLeft) }, (_, i) => i + 1).map((n) => (
                        <option key={n} value={n} className="bg-charcoal text-white">{n} {n === 1 ? "Explorer" : "Explorers"}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Coupon Code */}
                <div>
                  <label className="block text-[10px] text-white/50 uppercase tracking-widest font-mono mb-1">Discount Coupon</label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Ticket size={14} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/35" />
                      <input
                        type="text"
                        placeholder="Try 'BOHO20'"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        className="w-full bg-black/40 border border-white/10 rounded-xl py-2.5 pl-11 pr-4 text-xs text-white placeholder-white/20 focus:outline-none focus:border-accent-tribe font-mono uppercase"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 py-2 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 rounded-xl text-[10px] font-bold uppercase tracking-wider text-white transition-all duration-300"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-[10px] text-red-400 mt-1 font-mono">{couponError}</p>}
                  {couponSuccess && <p className="text-[10px] text-green-400 mt-1 font-mono">{couponSuccess}</p>}
                </div>

                {/* Credit Card inputs */}
                <div className="border-t border-white/5 pt-4 mt-2">
                  <label className="block text-[10px] text-white/50 uppercase tracking-widest font-mono mb-2">Secure Payment Details (Stripe Simulation)</label>
                  <div className="space-y-3 bg-black/40 border border-white/5 rounded-2xl p-4">
                    
                    {/* Card Number */}
                    <div className="relative">
                      <CreditCard size={14} className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-white/35" />
                      <input
                        type="text"
                        required
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={(e) => {
                          // Simple space formatting
                          const val = e.target.value.replace(/\D/g, "");
                          const matches = val.match(/\d{1,4}/g);
                          setCardNumber(matches ? matches.join(" ").substring(0, 19) : "");
                        }}
                        className="w-full bg-charcoal/80 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-xs text-white placeholder-white/25 focus:outline-none focus:border-accent-tribe font-mono"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      {/* Card Expiry */}
                      <input
                        type="text"
                        required
                        placeholder="MM / YY"
                        value={cardExpiry}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, "");
                          if (val.length >= 2) {
                            setCardExpiry(`${val.slice(0, 2)} / ${val.slice(2, 4)}`);
                          } else {
                            setCardExpiry(val);
                          }
                        }}
                        className="bg-charcoal/80 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/25 focus:outline-none focus:border-accent-tribe font-mono text-center"
                      />
                      {/* Card CVV */}
                      <input
                        type="password"
                        required
                        placeholder="CVV"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, "").substring(0, 3))}
                        className="bg-charcoal/80 border border-white/10 rounded-xl py-2.5 px-4 text-xs text-white placeholder-white/25 focus:outline-none focus:border-accent-tribe font-mono text-center"
                      />
                    </div>
                  </div>
                </div>

              </div>

              {/* Booking Submit */}
              <button
                type="submit"
                className="w-full bg-accent-tribe hover:bg-accent-tribe-hover py-3.5 rounded-xl text-black font-black text-xs uppercase tracking-widest transition-all duration-300 shadow-md shadow-accent-glow flex items-center justify-center gap-2 mt-6"
              >
                Pay &amp; Secure Booking
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
