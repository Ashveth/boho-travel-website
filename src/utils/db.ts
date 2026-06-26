export interface Trip {
  id: string;
  title: string;
  category: string;
  location: string;
  description: string;
  imageUrl: string;
  videoPreview?: string;
  dates: string[];
  duration: string;
  difficulty: "Easy" | "Moderate" | "Challenging" | "Extreme";
  price: number;
  seatsLeft: number;
  maxSeats: number;
  highlights: string[];
}

export interface BohoDrop {
  id: string;
  title: string;
  location: string;
  description: string;
  imageUrl: string;
  price: number;
  seatsAvailable: number;
  endsAt: string; // ISO date string
}

export interface BohianStory {
  id: string;
  author: string;
  authorAvatar: string;
  title: string;
  imageUrl: string;
  excerpt: string;
  likes: number;
  date: string;
}

export interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  tripsCount: number;
  points: number;
  role: string;
  badges: string[];
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  image?: string;
  likes: number;
  commentsCount: number;
  date: string;
  type: "general" | "buddy-request";
  buddyDetails?: {
    destination: string;
    travelDates: string;
    budget: string;
  };
}

export interface BlogPost {
  id: string;
  title: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}

// Initial Seeds
const INITIAL_TRIPS: Trip[] = [
  {
    id: "trip-1",
    title: "Kolad White Water Rafting",
    category: "River Adventures",
    location: "Kundalika River, Kolad",
    description: "Conquer the wild rapids of Kundalika River. An adrenaline-pumping experience spanning 12km of raging white waters surrounded by lush green forests.",
    imageUrl: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 12, 2026", "July 19, 2026"],
    duration: "1 Day",
    difficulty: "Moderate",
    price: 2499,
    seatsLeft: 8,
    maxSeats: 25,
    highlights: ["12km Class II-III Rafting", "Professional Guides", "Cliff Jumping Option", "Maharashtrian Lunch included"]
  },
  {
    id: "trip-2",
    title: "Night Kayaking & Bioluminescence",
    category: "Night Kayaking",
    location: "Coastal Waters, Alibaug",
    description: "Paddle under a blanket of stars through calm coastal inlets. If you are lucky, see the waters glow with glowing phytoplankton as your paddle breaks the surface.",
    imageUrl: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 11, 2026", "July 18, 2026"],
    duration: "1 Night",
    difficulty: "Easy",
    price: 3199,
    seatsLeft: 4,
    maxSeats: 12,
    highlights: ["Starlit Ocean Kayaking", "Premium Safety Gear", "Beachside Barbecue", "Acoustic Campfire Session"]
  },
  {
    id: "trip-3",
    title: "Harishchandragad Kokankada Trek",
    category: "Hidden Maharashtra",
    location: "Malshej Region",
    description: "Stand on the edge of the mighty Kokankada - a semicircular cliff overhang facing the Konkan. Witness a rare circular rainbow (Glory) and test your limits.",
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 11, 2026", "July 12, 2026", "July 18, 2026"],
    duration: "2 Days, 1 Night",
    difficulty: "Challenging",
    price: 2199,
    seatsLeft: 14,
    maxSeats: 30,
    highlights: ["Kokankada Sunset view", "Kedareshwar Cave temple visit", "Overnight camping on peak", "Traditional local meals"]
  },
  {
    id: "trip-4",
    title: "Bhandardara Secret Island Camp",
    category: "Camping",
    location: "Arthur Lake, Bhandardara",
    description: "Take a secret boat ride to a secluded private island on Arthur Lake. Camp under the clearest skies, far from city lights, with fireflies lighting up the trees.",
    imageUrl: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 11, 2026", "July 18, 2026"],
    duration: "2 Days, 1 Night",
    difficulty: "Easy",
    price: 1899,
    seatsLeft: 18,
    maxSeats: 40,
    highlights: ["Lake Boating", "Star Gazing session", "BYOB campfire setup", "Lakeside Barbecue"]
  },
  {
    id: "trip-5",
    title: "Malshej Ghat Cloud Walk",
    category: "Monsoon Escapes",
    location: "Western Ghats, Malshej",
    description: "Wander through low-hanging clouds and cascading monsoon waterfalls. Experience the dramatic flora and fauna of the Western Ghats at their greenest peak.",
    imageUrl: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 12, 2026", "July 19, 2026"],
    duration: "1 Day",
    difficulty: "Easy",
    price: 1399,
    seatsLeft: 12,
    maxSeats: 30,
    highlights: ["10+ Waterfall crossings", "Fog walks on mountain ridges", "Flamingo watching at Dam", "Hot local tea & snacks"]
  },
  {
    id: "trip-6",
    title: "Coastal Ride to Dapoli beaches",
    category: "Bike Expeditions",
    location: "Konkan Highway, Dapoli",
    description: "Ride your machine along the sweeping curves of the Konkan coastline. Explore empty white-sand beaches, historical sea forts, and local mango orchards.",
    imageUrl: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 17, 2026", "July 24, 2026"],
    duration: "3 Days, 2 Nights",
    difficulty: "Moderate",
    price: 5499,
    seatsLeft: 5,
    maxSeats: 15,
    highlights: ["Coastal highway ride route", "Harnai beach seafood feast", "Dolphin safari boat trip", "Oceanfront villa stay"]
  },
  {
    id: "trip-7",
    title: "Kalsubai Peak Monsoon Summit",
    category: "Hidden Maharashtra",
    location: "Bari Village",
    description: "Trek to the highest point of Maharashtra (5400 ft). Traverse ladders bolted onto vertical rock faces surrounded by misty monsoon winds and wild flowers.",
    imageUrl: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 12, 2026", "July 19, 2026"],
    duration: "1 Day",
    difficulty: "Challenging",
    price: 1599,
    seatsLeft: 22,
    maxSeats: 35,
    highlights: ["Summit of Highest Peak of MH", "Thrilling iron ladders", "Temple view in clouds", "Village homestay breakfast"]
  },
  {
    id: "trip-8",
    title: "Bhira Devkund Secret Waterfall Walk",
    category: "Forest Trails",
    location: "Bhira forest, Karjat",
    description: "Embark on a deep forest trek leading to Devkund waterfall, where three rivers originate. Swim in the crystal clear, bluish-green natural plunge pool.",
    imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 12, 2026", "July 19, 2026"],
    duration: "1 Day",
    difficulty: "Moderate",
    price: 1799,
    seatsLeft: 10,
    maxSeats: 20,
    highlights: ["Dense forest trail hike", "Natural bluish plunge pool swim", "Experienced river lifesavers", "Tribal village lunch"]
  },
  {
    id: "trip-9",
    title: "Andharban Dark Forest Trek",
    category: "Forest Trails",
    location: "Pimpri, Tamhini Ghat",
    description: "Trek through a forest so dense that sunlight struggles to hit the floor. Enjoy mist-covered valley views and the rushing Kundalika source stream.",
    imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 12, 2026", "July 19, 2026"],
    duration: "1 Day",
    difficulty: "Moderate",
    price: 1699,
    seatsLeft: 15,
    maxSeats: 30,
    highlights: ["Deep canopy jungle trail", "Kundalika valley viewpoints", "River streams crossings", "Local Maharashtrian buffet"]
  },
  {
    id: "trip-10",
    title: "Karjat Ranch Camping & Stargazing",
    category: "Weekend Getaways",
    location: "Karjat foothills",
    description: "A luxury outdoor camp set in a private ranch in Karjat. Unwind with horseback riding, rustic clay-oven pizzas, and guided sky maps with high-power telescopes.",
    imageUrl: "https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&w=1200&q=80",
    dates: ["July 11, 2026", "July 18, 2026"],
    duration: "2 Days, 1 Night",
    difficulty: "Easy",
    price: 2999,
    seatsLeft: 9,
    maxSeats: 15,
    highlights: ["Astronomy and telescope guide", "Artisanal clay-oven pizza", "Horseback ranch tour", "Plush tents with air mattress"]
  }
];

const INITIAL_DROPS: BohoDrop[] = [
  {
    id: "drop-1",
    title: "The Silent Valley Summit",
    location: "Sandhan Valley Overhang",
    description: "A suspension camp suspended 200 feet in mid-air inside the Sandhan Valley gorge. Only 5 seats available. Experience zero-gravity sleeping.",
    imageUrl: "https://images.unsplash.com/photo-1533240332313-0db49b439ad3?auto=format&fit=crop&w=1200&q=80",
    price: 12499,
    seatsAvailable: 3,
    // Set expiry to 3 days from now
    endsAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: "drop-2",
    title: "Volcanic Crater Kayaking",
    location: "Lonar Meteor Crater Lake",
    description: "A scientific exploration kayak tour inside the hyper-saline meteorite crater lake of Lonar. Led by a geological researcher. No repeats.",
    imageUrl: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=80",
    price: 8999,
    seatsAvailable: 4,
    endsAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000).toISOString()
  }
];

const INITIAL_STORIES: BohianStory[] = [
  {
    id: "story-1",
    author: "Kabir Shergill",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    title: "Finding Peace on the Edge of Kokankada",
    imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    excerpt: "Sitting on the edge, looking down into a 2,000-foot drop filled with clouds. In that moment, the noise in my head stopped. BOHO helped me find my tribe and myself.",
    likes: 342,
    date: "June 12, 2026"
  },
  {
    id: "story-2",
    author: "Riya Sen",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    title: "Living in the Spray of Devkund Plunge",
    imageUrl: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?auto=format&fit=crop&w=800&q=80",
    excerpt: "We walked for hours in a pouring rain, soaked to the bone. When we stepped into the Devkund opening and saw that pool... we didn't just take pictures. We plunged.",
    likes: 512,
    date: "June 20, 2026"
  },
  {
    id: "story-3",
    author: "Aditya Roy",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    title: "Two Wheels, Three Days, Countless Stories",
    imageUrl: "https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=80",
    excerpt: "The coastal road of Dapoli isn't just tarmac. It's a corridor of mango groves, sea spray, and broken fort walls. Riding with 12 strangers who became family.",
    likes: 289,
    date: "June 24, 2026"
  }
];

const INITIAL_LEADERBOARD: LeaderboardUser[] = [
  {
    rank: 1,
    name: "Kabir Shergill",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    tripsCount: 18,
    points: 4800,
    role: "Trailblazer Elite",
    badges: ["🏍️ Rider", "🏕️ Camper", "🔥 Trailblazer", "🌧️ Monsoon Hunter"]
  },
  {
    rank: 2,
    name: "Riya Sen",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    tripsCount: 14,
    points: 3900,
    role: "Wandering Soul",
    badges: ["📸 Story Collector", "🏕️ Camper", "🌊 River Nomad", "🌧️ Monsoon Hunter"]
  },
  {
    rank: 3,
    name: "Ishaan Mehta",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    tripsCount: 11,
    points: 2900,
    role: "Wilderness Expert",
    badges: ["🏕️ Camper", "🌊 River Nomad", "🔥 Trailblazer"]
  },
  {
    rank: 4,
    name: "Ananya Deshmukh",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    tripsCount: 9,
    points: 2400,
    role: "Camp Coordinator",
    badges: ["🏕️ Camper", "🌧️ Monsoon Hunter", "📸 Story Collector"]
  }
];

const INITIAL_COMMUNITY_FEED: CommunityPost[] = [
  {
    id: "post-1",
    authorName: "Kabir Shergill",
    authorAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
    content: "Who is riding to Bhandardara this weekend? Planning to start from Thane at 5:00 AM sharp to catch the sunrise fog over the lake. Let's form a troop!",
    likes: 24,
    commentsCount: 7,
    date: "2 hours ago",
    type: "buddy-request",
    buddyDetails: {
      destination: "Bhandardara Lake ride",
      travelDates: "This coming Sat - Sun",
      budget: "₹2,000 - ₹3,000"
    }
  },
  {
    id: "post-2",
    authorName: "Tanya Kapoor",
    authorAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    content: "Just came back from Andharban canopy walk. The monsoon stream flows are high, make sure you wear good grip trekking shoes! The valley views are fully whiteout with clouds.",
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
    likes: 42,
    commentsCount: 3,
    date: "5 hours ago",
    type: "general"
  },
  {
    id: "post-3",
    authorName: "Dev Dixit",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    content: "Looking for a kayaking partner for the upcoming night expedition in Alibaug. I have booking code discounts we can share!",
    likes: 12,
    commentsCount: 9,
    date: "1 day ago",
    type: "buddy-request",
    buddyDetails: {
      destination: "Alibaug Night Kayaking",
      travelDates: "July 4th weekend",
      budget: "₹3,500 approx"
    }
  }
];

const INITIAL_BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Kokankada: How to Survive the Mighty Overhang",
    author: "Kabir Shergill",
    date: "June 18, 2026",
    readTime: "6 min read",
    category: "Trekking Guides",
    excerpt: "A complete guide on routes, packing essentials, wind patterns, and photographic points for conquering Kokankada at Harishchandragad.",
    content: `Kokankada is not just a cliff; it's a colossal amphitheater sculpted by nature. Standing on its rim, you look down a sheer drop of 2,000 feet that curves inward, resembling a cobra's hood. During monsoons, this drop acts as a funnel, forcing rising winds upwards. 

    If you release dry grass from the edge, the wind carries it straight back up to you. Sometimes, a magical phenomenon known as 'The Broken Spectre' occurs, creating a circular rainbow with your own shadow at the center.

    ### Packing Essentials:
    1. **Windbreaker:** The wind speeds at the top can exceed 60 km/h.
    2. **High-traction boots:** The iron stairs on the trek route can get slippery with algae.
    3. **Waterproof dry sacks:** Protect your camera gear and electronics from sudden rain gusts.
    
    Conquer it with respect, and returned transformed.`,
    imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "blog-2",
    title: "Chasing Fireflies in Bhandardara Lake",
    author: "Riya Sen",
    date: "June 22, 2026",
    readTime: "4 min read",
    category: "Campfire Diaries",
    excerpt: "Every pre-monsoon summer, Bhandardara's forests light up in a brilliant display of mating fireflies. Here is how to experience it responsibly.",
    content: `Before the heavy monsoons arrive in Western Maharashtra, a spectacular light show happens in the forests surrounding Arthur Lake. Millions of fireflies gather in the trees, pulsating in synchronized patterns to attract mates.

    Under the dark sky, entire trees glow like Christmas light setups. Walking through the foliage feels like stepping inside a bioluminescent dreamscape.

    To ensure we preserve this fragile ecosystem, please follow these community guidelines:
    - **No flashlight pointers:** Artificial lights disorient fireflies and disrupt their communication.
    - **Keep talking to a whisper:** Noise disrupts the mating ritual.
    - **Carry trash back:** The camp stays green or we don't return.`,
    imageUrl: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?auto=format&fit=crop&w=800&q=80"
  }
];

export function initializeDB() {
  if (typeof window === "undefined") return;

  if (!localStorage.getItem("boho_trips")) {
    localStorage.setItem("boho_trips", JSON.stringify(INITIAL_TRIPS));
  }
  if (!localStorage.getItem("boho_drops")) {
    localStorage.setItem("boho_drops", JSON.stringify(INITIAL_DROPS));
  }
  if (!localStorage.getItem("boho_stories")) {
    localStorage.setItem("boho_stories", JSON.stringify(INITIAL_STORIES));
  }
  if (!localStorage.getItem("boho_leaderboard")) {
    localStorage.setItem("boho_leaderboard", JSON.stringify(INITIAL_LEADERBOARD));
  }
  if (!localStorage.getItem("boho_feed")) {
    localStorage.setItem("boho_feed", JSON.stringify(INITIAL_COMMUNITY_FEED));
  }
  if (!localStorage.getItem("boho_blogs")) {
    localStorage.setItem("boho_blogs", JSON.stringify(INITIAL_BLOGS));
  }

  // Seed default admin and user profiles if not present
  if (!localStorage.getItem("boho_users")) {
    const defaultUsers = {
      kabir: {
        username: "kabir",
        name: "Kabir Shergill",
        email: "kabir@boho.wild",
        completedTripsCount: 4,
        badges: ["🔥 Trailblazer", "🏍️ Rider", "🏕️ Camper"],
        points: 1200,
        bookings: [
          {
            id: "BK-883492",
            tripId: "trip-3",
            tripTitle: "Harishchandragad Kokankada Trek",
            date: "June 28, 2026",
            guests: 1,
            totalPrice: 2199,
            bookingDate: "Jun 10, 2026",
            status: "confirmed"
          }
        ]
      },
      admin: {
        username: "admin",
        name: "Boho Chief Ranger",
        email: "admin@boho.wild",
        completedTripsCount: 25,
        badges: ["👑 Clan Chief", "🔥 Trailblazer", "🏕️ Camper"],
        points: 9999,
        bookings: []
      }
    };
    localStorage.setItem("boho_users", JSON.stringify(defaultUsers));
  }
}

export function getTrips(): Trip[] {
  if (typeof window === "undefined") return INITIAL_TRIPS;
  initializeDB();
  return JSON.parse(localStorage.getItem("boho_trips") || "[]");
}

export function getDrops(): BohoDrop[] {
  if (typeof window === "undefined") return INITIAL_DROPS;
  initializeDB();
  return JSON.parse(localStorage.getItem("boho_drops") || "[]");
}

export function getStories(): BohianStory[] {
  if (typeof window === "undefined") return INITIAL_STORIES;
  initializeDB();
  return JSON.parse(localStorage.getItem("boho_stories") || "[]");
}

export function getLeaderboard(): LeaderboardUser[] {
  if (typeof window === "undefined") return INITIAL_LEADERBOARD;
  initializeDB();
  return JSON.parse(localStorage.getItem("boho_leaderboard") || "[]");
}

export function getFeed(): CommunityPost[] {
  if (typeof window === "undefined") return INITIAL_COMMUNITY_FEED;
  initializeDB();
  return JSON.parse(localStorage.getItem("boho_feed") || "[]");
}

export function saveFeed(posts: CommunityPost[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem("boho_feed", JSON.stringify(posts));
}

export function getBlogs(): BlogPost[] {
  if (typeof window === "undefined") return INITIAL_BLOGS;
  initializeDB();
  return JSON.parse(localStorage.getItem("boho_blogs") || "[]");
}

export function saveBlogs(blogs: BlogPost[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem("boho_blogs", JSON.stringify(blogs));
}

export function addTrip(trip: Omit<Trip, "id" | "seatsLeft">): Trip {
  const trips = getTrips();
  const newTrip: Trip = {
    ...trip,
    id: "trip-" + (trips.length + 1),
    seatsLeft: trip.maxSeats
  };
  const updatedTrips = [newTrip, ...trips];
  localStorage.setItem("boho_trips", JSON.stringify(updatedTrips));
  window.dispatchEvent(new Event("boho_trips_updated"));
  return newTrip;
}
