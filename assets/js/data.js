// Mock Properties Database for Micheal Oluwapelumi Realty
const propertiesData = [
  {
    id: 1,
    title: "The Grand Horizon Luxury Mansion",
    price: 850000000, // 850M Naira
    type: "sale",
    category: "Luxury Homes",
    location: "Ikoyi, Lagos",
    bedrooms: 5,
    bathrooms: 6,
    area: 780, // sqm
    featured: true,
    images: [
      "assets/images/hero_bg.png",
      "assets/images/villa.png",
      "assets/images/apartment.png"
    ],
    description: "An architectural masterpiece situated in the heart of Ikoyi, Lagos. This ultra-luxury mansion offers a seamless blend of contemporary design, high-end materials, and cutting-edge home automation. Experience luxury living with panoramic waterfront views, double-height ceilings, and custom-designed finishes throughout. The property boasts a private elevator, an infinity swimming pool overlooking the lagoon, a private cinema, and high-security installations.",
    amenities: [
      "Swimming Pool",
      "24/7 Smart Security",
      "Home Automation",
      "Waterfront View",
      "Private Cinema",
      "Elevator",
      "Gymnasium",
      "Fitted Kitchen",
      "Boys Quarters"
    ],
    agent: {
      name: "Micheal Oluwapelumi",
      phone: "09068205995",
      email: "adekunlemicheal544@gmail.com",
      avatar: "assets/images/avatar.png"
    }
  },
  {
    id: 2,
    title: "Elite Sky-View Penthouse",
    price: 420000000, // 420M Naira
    type: "sale",
    category: "Apartments",
    location: "Lekki Phase 1, Lagos",
    bedrooms: 3,
    bathrooms: 4,
    area: 320, // sqm
    featured: true,
    images: [
      "assets/images/apartment.png",
      "assets/images/hero_bg.png",
      "assets/images/villa.png"
    ],
    description: "Perched high above Lekki, this modern penthouse offers breathtaking city skyline views and unmatched privacy. Featuring open-concept layouts, floor-to-ceiling glass windows, and a massive wrap-around terrace, this apartment is perfect for urban luxury seekers. The custom marble kitchen is equipped with top-tier integrated appliances, and the master suite has a resort-style spa bath.",
    amenities: [
      "City Skyline View",
      "Wrap-around Terrace",
      "24/7 Power Supply",
      "Rooftop Pool",
      "Concierge Service",
      "Marble Countertops",
      "Underground Parking"
    ],
    agent: {
      name: "Micheal Oluwapelumi",
      phone: "09068205995",
      email: "adekunlemicheal544@gmail.com",
      avatar: "assets/images/avatar.png"
    }
  },
  {
    id: 3,
    title: "Premium Commercial Plaza",
    price: 1500000000, // 1.5B Naira
    type: "sale",
    category: "Commercial Properties",
    location: "Victoria Island, Lagos",
    bedrooms: null,
    bathrooms: 12,
    area: 1200, // sqm
    featured: true,
    images: [
      "assets/images/commercial.png",
      "assets/images/hero_bg.png",
      "assets/images/villa.png"
    ],
    description: "A sleek, premium multi-story corporate building located in the main commercial hub of Victoria Island. Featuring modern glass curtain walls, open flexible floor plans, high-speed elevators, and a central HVAC system. Ideal for corporate headquarters or rental investment yields. The facility includes a dedicated transformer, massive generator sets, industrial water treatment, and parking space for up to 40 vehicles.",
    amenities: [
      "High-speed Elevators",
      "Dedicated Substation",
      "Ample Parking Lot",
      "Water Treatment Plant",
      "Central Air Conditioning",
      "24/7 CCTV & Security",
      "Fire Alarm System"
    ],
    agent: {
      name: "Micheal Oluwapelumi",
      phone: "09068205995",
      email: "adekunlemicheal544@gmail.com",
      avatar: "assets/images/avatar.png"
    }
  },
  {
    id: 4,
    title: "The Royal Crest Villa",
    price: 650000000, // 650M Naira
    type: "sale",
    category: "Houses",
    location: "Maitama, Abuja",
    bedrooms: 6,
    bathrooms: 7,
    area: 650, // sqm
    featured: false,
    images: [
      "assets/images/villa.png",
      "assets/images/hero_bg.png",
      "assets/images/apartment.png"
    ],
    description: "This elegant architectural masterpiece in Maitama, Abuja is designed for comfort and grandeur. Featuring 6 massive bedrooms all en-suite, three distinct living rooms, a gourmet kitchen with custom cabinetry, and a lush green courtyard. Complete with smart locks, CCTV coverage, and standby solar power systems.",
    amenities: [
      "Smart Locking System",
      "Solar Power Backup",
      "Courtyard & Gardens",
      "Fully En-Suite Rooms",
      "3 Spacious Lounges",
      "24/7 Security Patrols"
    ],
    agent: {
      name: "Micheal Oluwapelumi",
      phone: "09068205995",
      email: "adekunlemicheal544@gmail.com",
      avatar: "assets/images/avatar.png"
    }
  },
  {
    id: 5,
    title: "Prime Oakwood Estate Land",
    price: 85000000, // 85M Naira
    type: "sale",
    category: "Land",
    location: "Epe, Lagos",
    bedrooms: null,
    bathrooms: null,
    area: 1000, // sqm (2 plots)
    featured: false,
    images: [
      "assets/images/hero_bg.png",
      "assets/images/villa.png",
      "assets/images/commercial.png"
    ],
    description: "A completely dry and cleared parcel of land located in a fast-developing luxury gated community in Epe. Perfect for custom residential development or high-capital appreciation investment. Comes with a Certificate of Occupancy (C of O), paved access roads, street lights, and drainage networks.",
    amenities: [
      "Gated Community",
      "Gravel Access Roads",
      "Certificate of Occupancy",
      "100% Dry Land",
      "Street Lighting",
      "Drainage System"
    ],
    agent: {
      name: "Micheal Oluwapelumi",
      phone: "09068205995",
      email: "adekunlemicheal544@gmail.com",
      avatar: "assets/images/avatar.png"
    }
  },
  {
    id: 6,
    title: "Sunset Boulevard Serviced Estate",
    price: 350000000, // 350M Naira
    type: "sale",
    category: "Estates",
    location: "Chevron, Lekki, Lagos",
    bedrooms: 4,
    bathrooms: 5,
    area: 450, // sqm
    featured: false,
    images: [
      "assets/images/villa.png",
      "assets/images/apartment.png",
      "assets/images/hero_bg.png"
    ],
    description: "Located within the highly coveted, serene Sunset Boulevard Estate, this fully serviced 4-bedroom terrace house features top-notch architectural design, modern finishing, and a cozy private garden space. Residents enjoy access to community pools, estate parks, water treatment facilities, and around-the-clock military-grade security.",
    amenities: [
      "Fully Serviced Estate",
      "Children's Play Area",
      "Recreational Park",
      "Standby Generator",
      "Industrial Borehole",
      "CCTV Monitoring"
    ],
    agent: {
      name: "Micheal Oluwapelumi",
      phone: "09068205995",
      email: "adekunlemicheal544@gmail.com",
      avatar: "assets/images/avatar.png"
    }
  },
  {
    id: 7,
    title: "Modern Minimalist Duplex",
    price: 280000000, // 280M Naira
    type: "sale",
    category: "Houses",
    location: "Ajah, Lagos",
    bedrooms: 4,
    bathrooms: 5,
    area: 380, // sqm
    featured: false,
    images: [
      "assets/images/villa.png",
      "assets/images/hero_bg.png",
      "assets/images/apartment.png"
    ],
    description: "A newly constructed, super-sleek 4-bedroom semi-detached duplex in Ajah, Lagos. Built with premium materials, high-gloss kitchen cabinets, custom lighting systems, and fully integrated speakers. Excellent proximity to top-tier schools and retail centers.",
    amenities: [
      "Integrated Audio System",
      "Fully Fitted Kitchen",
      "Car Port for 3 Cars",
      "CCTV System",
      "Modern Walk-in Wardrobe",
      "Jacuzzi Baths"
    ],
    agent: {
      name: "Micheal Oluwapelumi",
      phone: "09068205995",
      email: "adekunlemicheal544@gmail.com",
      avatar: "assets/images/avatar.png"
    }
  },
  {
    id: 8,
    title: "Luxury Marina Waterfront Apartment",
    price: 550000000, // 550M Naira
    type: "sale",
    category: "Luxury Homes",
    location: "Banana Island, Lagos",
    bedrooms: 4,
    bathrooms: 5,
    area: 400, // sqm
    featured: true,
    images: [
      "assets/images/apartment.png",
      "assets/images/hero_bg.png",
      "assets/images/villa.png"
    ],
    description: "An outstanding 4-bedroom luxury waterfront apartment situated on the exclusive Banana Island, Lagos. It offers a spectacular view of the lagoon from the master suite and living room balcony. Equipped with modern Gaggenau kitchen items, high-gloss floor tiles, automation controls, and access to private yacht docks.",
    amenities: [
      "Lagoon Frontage",
      "Yacht Dock Access",
      "High-end Italian Tiles",
      "Gaggenau Kitchen Appliances",
      "Water Treatment Facilities",
      "Infinity Community Pool",
      "Squash Court"
    ],
    agent: {
      name: "Micheal Oluwapelumi",
      phone: "09068205995",
      email: "adekunlemicheal544@gmail.com",
      avatar: "assets/images/avatar.png"
    }
  }
];

// Helper formatting utilities
function formatPrice(priceNum) {
  if (priceNum >= 1000000000) {
    return `₦${(priceNum / 1000000000).toFixed(1)} Billion`;
  } else if (priceNum >= 1000000) {
    return `₦${(priceNum / 1000000).toFixed(0)} Million`;
  }
  return `₦${priceNum.toLocaleString()}`;
}
