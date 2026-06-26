"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type TribeType = "chhora" | "chhori";

export interface User {
  username: string;
  name: string;
  email: string;
  completedTripsCount: number;
  badges: string[];
  points: number;
  bookings: Booking[];
}

export interface Booking {
  id: string;
  tripId: string;
  tripTitle: string;
  date: string;
  guests: number;
  totalPrice: number;
  bookingDate: string;
  status: "confirmed" | "completed" | "cancelled";
}

interface TribeContextType {
  tribe: TribeType;
  setTribe: (tribe: TribeType) => void;
  user: User | null;
  loginUser: (username: string) => boolean;
  registerUser: (username: string, name: string, email: string, referralCode?: string) => boolean;
  logoutUser: () => void;
  bookTrip: (tripId: string, tripTitle: string, price: number, date: string, guests: number, referralCode?: string) => boolean;
  isAuthOpen: boolean;
  setIsAuthOpen: (open: boolean) => void;
  isBookingOpen: boolean;
  setIsBookingOpen: (open: boolean) => void;
  selectedTripId: string | null;
  setSelectedTripId: (id: string | null) => void;
  isDashboardOpen: boolean;
  setIsDashboardOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  addPoints: (amount: number) => void;
  triggerNotification: (title: string, message: string) => void;
  notification: { title: string; message: string } | null;
}

const TribeContext = createContext<TribeContextType | undefined>(undefined);

export function TribeProvider({ children }: { children: React.ReactNode }) {
  const [tribe, setTribeState] = useState<TribeType>("chhora");
  const [user, setUser] = useState<User | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [notification, setNotification] = useState<{ title: string; message: string } | null>(null);

  // Sync tribe with DOM attribute and LocalStorage
  const setTribe = (newTribe: TribeType) => {
    setTribeState(newTribe);
    localStorage.setItem("boho_tribe", newTribe);
    document.documentElement.setAttribute("data-tribe", newTribe);
    triggerNotification(
      `Tribe Shifted: BOHO ${newTribe === "chhora" ? "CHHORA 🐻" : "CHHORI 🌿"}`,
      `Theme, typography accents, and content style shifted to ${newTribe === "chhora" ? "rugged trail-seeker" : "free-spirited storyteller"}.`
    );
  };

  const triggerNotification = (title: string, message: string) => {
    setNotification({ title, message });
    setTimeout(() => {
      setNotification((prev) => (prev?.title === title ? null : prev));
    }, 4500);
  };

  // On mount, load tribe preference and current user session
  useEffect(() => {
    const savedTribe = localStorage.getItem("boho_tribe") as TribeType;
    if (savedTribe === "chhora" || savedTribe === "chhori") {
      setTribeState(savedTribe);
      document.documentElement.setAttribute("data-tribe", savedTribe);
    } else {
      document.documentElement.setAttribute("data-tribe", "chhora");
    }

    const activeUser = localStorage.getItem("boho_active_user");
    if (activeUser) {
      const users = JSON.parse(localStorage.getItem("boho_users") || "{}");
      if (users[activeUser]) {
        setUser(users[activeUser]);
      }
    }
  }, []);

  const loginUser = (username: string): boolean => {
    const normalizedUsername = username.toLowerCase().trim();
    const users = JSON.parse(localStorage.getItem("boho_users") || "{}");
    
    if (users[normalizedUsername]) {
      setUser(users[normalizedUsername]);
      localStorage.setItem("boho_active_user", normalizedUsername);
      triggerNotification("Welcome back Explorer!", `Logged in as ${users[normalizedUsername].name}. Ready for the wild?`);
      return true;
    }
    return false;
  };

  const registerUser = (username: string, name: string, email: string, referralCode?: string): boolean => {
    const normalizedUsername = username.toLowerCase().trim();
    const users = JSON.parse(localStorage.getItem("boho_users") || "{}");

    if (users[normalizedUsername]) {
      return false; // Already exists
    }

    // Default badges for new explorer
    const badges = ["🔥 Trailblazer"];
    let points = 100; // Starter points

    // Handle referral rewards
    if (referralCode) {
      const trimmedCode = referralCode.trim().toLowerCase();
      if (users[trimmedCode]) {
        // Reward the referer
        users[trimmedCode].points += 250;
        if (!users[trimmedCode].badges.includes("📢 Top Ambassador")) {
          users[trimmedCode].badges.push("📢 Top Ambassador");
        }
        // Save referer update
        localStorage.setItem("boho_users", JSON.stringify(users));
        
        // Reward the referred user
        points += 150;
        badges.push("🤝 Buddy Explorer");
      }
    }

    const newUser: User = {
      username: normalizedUsername,
      name,
      email,
      completedTripsCount: 0,
      badges,
      points,
      bookings: []
    };

    users[normalizedUsername] = newUser;
    localStorage.setItem("boho_users", JSON.stringify(users));
    localStorage.setItem("boho_active_user", normalizedUsername);
    setUser(newUser);
    
    triggerNotification(
      "Tribe Registered! 🏕️",
      `Welcome to BOHO, ${name}! You've joined the movement. Check your profile dashboard.`
    );
    return true;
  };

  const logoutUser = () => {
    localStorage.removeItem("boho_active_user");
    setUser(null);
    setIsDashboardOpen(false);
    triggerNotification("Logged Out", "Return soon. The trail doesn't sleep.");
  };

  const bookTrip = (
    tripId: string,
    tripTitle: string,
    price: number,
    date: string,
    guests: number,
    referralCode?: string
  ): boolean => {
    if (!user) return false;

    const normalizedUsername = user.username;
    const users = JSON.parse(localStorage.getItem("boho_users") || "{}");
    const currentUser = users[normalizedUsername] as User;

    if (!currentUser) return false;

    // Create booking object
    const newBooking: Booking = {
      id: "BK-" + Math.floor(100000 + Math.random() * 900000),
      tripId,
      tripTitle,
      date,
      guests,
      totalPrice: price * guests,
      bookingDate: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      }),
      status: "confirmed"
    };

    // Calculate new stats
    currentUser.bookings = [newBooking, ...currentUser.bookings];
    currentUser.points += 200 * guests;
    currentUser.completedTripsCount = currentUser.bookings.filter(b => b.status === "confirmed" || b.status === "completed").length;

    // Check for new badge unlocks
    const updatedBadges = [...currentUser.badges];
    if (currentUser.completedTripsCount >= 1 && !updatedBadges.includes("🏕️ Camper")) {
      updatedBadges.push("🏕️ Camper");
      triggerNotification("Badge Unlocked!", "You have earned the '🏕️ Camper' badge!");
    }
    if (currentUser.completedTripsCount >= 3 && !updatedBadges.includes("🌊 River Nomad")) {
      updatedBadges.push("🌊 River Nomad");
      triggerNotification("Badge Unlocked!", "You have earned the '🌊 River Nomad' badge!");
    }
    if (currentUser.completedTripsCount >= 5 && !updatedBadges.includes("🌧️ Monsoon Hunter")) {
      updatedBadges.push("🌧️ Monsoon Hunter");
      triggerNotification("Badge Unlocked!", "You have earned the '🌧️ Monsoon Hunter' badge!");
    }
    currentUser.badges = updatedBadges;

    // Save back to DB
    users[normalizedUsername] = currentUser;
    localStorage.setItem("boho_users", JSON.stringify(users));
    setUser(currentUser);

    // Update global trip seat count in DB
    const trips = JSON.parse(localStorage.getItem("boho_trips") || "[]");
    const updatedTrips = trips.map((t: any) => {
      if (t.id === tripId) {
        return { ...t, seatsLeft: Math.max(0, t.seatsLeft - guests) };
      }
      return t;
    });
    localStorage.setItem("boho_trips", JSON.stringify(updatedTrips));
    
    // Dispatch a custom event to notify components that trips changed
    window.dispatchEvent(new Event("boho_trips_updated"));

    triggerNotification(
      "Booking Successful! ✈️",
      `Trip to ${tripTitle} confirmed for ${guests} guests on ${date}.`
    );
    return true;
  };

  const addPoints = (amount: number) => {
    if (!user) return;
    const users = JSON.parse(localStorage.getItem("boho_users") || "{}");
    const currentUser = users[user.username];
    if (currentUser) {
      currentUser.points += amount;
      users[user.username] = currentUser;
      localStorage.setItem("boho_users", JSON.stringify(users));
      setUser(currentUser);
      triggerNotification("Points Added!", `You earned +${amount} adventure points.`);
    }
  };

  return (
    <TribeContext.Provider
      value={{
        tribe,
        setTribe,
        user,
        loginUser,
        registerUser,
        logoutUser,
        bookTrip,
        isAuthOpen,
        setIsAuthOpen,
        isBookingOpen,
        setIsBookingOpen,
        selectedTripId,
        setSelectedTripId,
        isDashboardOpen,
        setIsDashboardOpen,
        isAdminOpen,
        setIsAdminOpen,
        addPoints,
        triggerNotification,
        notification
      }}
    >
      {children}
    </TribeContext.Provider>
  );
}

export function useTribe() {
  const context = useContext(TribeContext);
  if (context === undefined) {
    throw new Error("useTribe must be used within a TribeProvider");
  }
  return context;
}
