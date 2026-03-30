// src/data/events.js
// Curated Unsplash photos matched to each event type

export const SEED_EVENTS = [
  {
    id: "1",
    title: "Jazz Under the Stars",
    category: "Music",
    location: "Maitama Amphitheatre, Abuja",
    date: "2026-04-12",
    time: "19:00",
    price: 5000,
    capacity: 200,
    // Outdoor jazz concert — warm stage lighting, intimate crowd
    image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=900&q=85&auto=format&fit=crop",
    description:
      "An enchanting evening of live jazz performances beneath the open sky. Featuring celebrated local artists and surprise guest appearances, this outdoor concert promises an unforgettable night of smooth rhythms, cool breezes, and community connection.",
    tags: ["Live Music", "Outdoor", "Jazz"],
    featured: true,
  },
  {
    id: "2",
    title: "Tech Innovation Summit 2026",
    category: "Technology",
    location: "Transcorp Hilton, Abuja",
    date: "2026-04-20",
    time: "09:00",
    price: 15000,
    capacity: 500,
    // Large modern tech conference auditorium with stage lighting
    image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=900&q=85&auto=format&fit=crop",
    description:
      "Nigeria's premier gathering of tech founders, investors, and innovators. Two days of keynotes, workshops, and networking sessions focused on AI, fintech, and the future of the African tech ecosystem.",
    tags: ["Tech", "Networking", "Startup"],
    featured: true,
  },
  {
    id: "3",
    title: "Abuja Food & Culture Festival",
    category: "Food",
    location: "Millennium Park, Abuja",
    date: "2026-05-02",
    time: "11:00",
    price: 2500,
    capacity: 1000,
    // Vibrant outdoor food market with colourful dishes on display
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=900&q=85&auto=format&fit=crop",
    description:
      "A vibrant celebration of Nigerian culinary heritage and contemporary fusion. Sample dishes from over 40 vendors, attend cooking masterclasses with top chefs, and enjoy cultural performances throughout the day.",
    tags: ["Food", "Culture", "Family"],
    featured: false,
  },
  {
    id: "4",
    title: "Contemporary Art Exhibition",
    category: "Art",
    location: "National Gallery, Abuja",
    date: "2026-04-25",
    time: "10:00",
    price: 1500,
    capacity: 150,
    // Clean white-wall gallery with colourful modern paintings
    image: "https://images.unsplash.com/photo-1536924940846-227afb31e2a5?w=900&q=85&auto=format&fit=crop",
    description:
      "An exclusive showcase of emerging Nigerian artists exploring themes of identity, modernity, and resilience. Works include painting, sculpture, photography, and digital installations curated by leading art critics.",
    tags: ["Art", "Culture", "Exhibition"],
    featured: false,
  },
  {
    id: "5",
    title: "Wellness & Yoga Retreat",
    category: "Wellness",
    location: "Jabi Lake Park, Abuja",
    date: "2026-05-10",
    time: "07:00",
    price: 3500,
    capacity: 80,
    // Group sunrise yoga silhouettes on a lakeside dock
    image: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=900&q=85&auto=format&fit=crop",
    description:
      "A sunrise lakeside retreat combining guided yoga, breathwork, and mindfulness sessions. Includes a healthy breakfast, wellness goodies bag, and expert talks on holistic living in the modern world.",
    tags: ["Wellness", "Yoga", "Outdoor"],
    featured: false,
  },
  {
    id: "6",
    title: "Afrobeats Block Party",
    category: "Music",
    location: "Wuse 2, Abuja",
    date: "2026-04-18",
    time: "17:00",
    price: 4000,
    capacity: 600,
    // High-energy outdoor concert crowd with colourful stage lights
    image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=900&q=85&auto=format&fit=crop",
    description:
      "The city's biggest outdoor music event returns! Dance the night away to Afrobeats, Amapiano, and highlife from top DJs and live acts. Street food, bar stations, and an electric crowd make this unmissable.",
    tags: ["Music", "Dance", "Outdoor"],
    featured: true,
  },
  {
    id: "7",
    title: "Business & Entrepreneurship Forum",
    category: "Business",
    location: "Sheraton Hotel, Abuja",
    date: "2026-05-15",
    time: "09:00",
    price: 12000,
    capacity: 300,
    // Professional panel on a hotel stage, audience in foreground
    image: "https://images.unsplash.com/photo-1560523159-4a9692d222ef?w=900&q=85&auto=format&fit=crop",
    description:
      "Connect with business leaders, policymakers, and investors shaping Nigeria's economic landscape. Panel discussions, pitch competitions, and one-on-one mentoring sessions with industry giants.",
    tags: ["Business", "Networking", "Growth"],
    featured: false,
  },
  {
    id: "8",
    title: "Photography Masterclass",
    category: "Art",
    location: "Unity Fountain, Abuja",
    date: "2026-04-30",
    time: "14:00",
    price: 6000,
    capacity: 30,
    // Photographer at golden hour on urban street, warm bokeh
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=900&q=85&auto=format&fit=crop",
    description:
      "Learn street and portrait photography from award-winning photographers. This hands-on workshop takes you through the city's most photogenic locations with expert guidance on composition, lighting, and storytelling.",
    tags: ["Photography", "Workshop", "Creative"],
    featured: false,
  },
];

export const CATEGORIES = [
  "All",
  "Music",
  "Technology",
  "Food",
  "Art",
  "Wellness",
  "Business",
];
