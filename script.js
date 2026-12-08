/**
 * GRAND STAY — Luxury Hotel Booking Platform
 * Complete Vanilla JavaScript Application
 * Note: All 20 hotel entries, prices, ratings, and reviews are realistic demonstration data.
 */

/* =========================================================
   1. SAMPLE DATASET: EXACTLY 20 UNIQUE LUXURY HOTELS
========================================================= */
const HOTELS_DATA = [
  {
    id: 1,
    name: "Villa Aurelia Palazzo",
    city: "Lake Como",
    country: "Italy",
    stars: 5,
    rating: 5.0,
    reviews: 642,
    priceUSD: 1450,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An eighteenth-century neoclassical lakeside palazzo featuring private Riva boat docks, terraced botanical gardens, and Michelin-starred Lombardian gastronomy.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Deluxe Lakeview Room", multiplier: 1.0 },
      { name: "Cardinal Fresco Suite", multiplier: 1.45 },
      { name: "Royal Bellagio Penthouse", multiplier: 2.1 }
    ],
    sampleReview: { author: "Elena V.", text: "Waking up to mist rising over Lake Como from our private terrace was unforgettable." }
  },
  {
    id: 2,
    name: "Amanzoe Cliffside Sanctuary",
    city: "Porto Heli",
    country: "Greece",
    stars: 5,
    rating: 4.98,
    reviews: 519,
    priceUSD: 1680,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Crowning a serene Peloponnesian hilltop surrounded by olive groves, offering 360-degree Aegean views and marble-columned pavilions with private pools.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Olive Grove Pavilion", multiplier: 1.0 },
      { name: "Deluxe Sea Pool Pavilion", multiplier: 1.4 },
      { name: "Four-Bedroom Acropolis Villa", multiplier: 2.4 }
    ],
    sampleReview: { author: "Nikos K.", text: "Architectural perfection bathed in golden Aegean light." }
  },
  {
    id: 3,
    name: "The Kulm Alpine Palace",
    city: "St. Moritz",
    country: "Switzerland",
    stars: 5,
    rating: 4.95,
    reviews: 734,
    priceUSD: 1520,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Overlooking Lake St. Moritz at 1,856 meters, combining Belle Époque grandeur with a 2,000-square-meter open-air alpine hydrotherapy spa.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Engadin Valley Superior", multiplier: 1.0 },
      { name: "Corviglia Panoramic Suite", multiplier: 1.5 },
      { name: "Imperial Alpine Residence", multiplier: 2.2 }
    ],
    sampleReview: { author: "Lukas M.", text: "Ski-in convenience paired with the finest thermal spa in Switzerland." }
  },
  {
    id: 4,
    name: "Soneva Secret Atoll Villas",
    city: "Baa Atoll",
    country: "Maldives",
    stars: 5,
    rating: 4.94,
    reviews: 488,
    priceUSD: 2150,
    image: "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Set within a UNESCO Biosphere Reserve, these overwater timber villas feature retractable stargazing roofs, private waterslides, and barefoot butler service.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Crusoe Overwater Villa", multiplier: 1.0 },
      { name: "Sunset Lagoon Reserve", multiplier: 1.35 },
      { name: "Private Island Sanctuary", multiplier: 1.95 }
    ],
    sampleReview: { author: "Marcus R.", text: "Swam with manta rays right off our villa deck before breakfast." }
  },
  {
    id: 5,
    name: "Hoshinoya Arashiyama Retreat",
    city: "Kyoto",
    country: "Japan",
    stars: 5,
    rating: 4.92,
    reviews: 590,
    priceUSD: 1290,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Reached exclusively by wooden riverboat along the Oi River, offering cedarwood ryokan suites, Kaiseki dining, and private Zen garden pavilions.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Tsukihashi River Suite", multiplier: 1.0 },
      { name: "Yama-no-Ha Cedar Pavilion", multiplier: 1.4 },
      { name: "Kyogura Imperial Residence", multiplier: 1.9 }
    ],
    sampleReview: { author: "Kenji T.", text: "Pure tranquility surrounded by maple trees and lantern-lit stone paths." }
  },
  {
    id: 6,
    name: "Hôtel de Crillon Royal",
    city: "Paris",
    country: "France",
    stars: 5,
    rating: 4.90,
    reviews: 812,
    priceUSD: 1590,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A historic 18th-century landmark overlooking Place de la Concorde, blending Parisian haute couture interiors with a gold-tiled subterranean pool.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Premier Courtyard Room", multiplier: 1.0 },
      { name: "Concorde Eiffel View Suite", multiplier: 1.55 },
      { name: "Les Grands Appartements", multiplier: 2.3 }
    ],
    sampleReview: { author: "Claire D.", text: "Impeccable Parisian elegance steps away from the Tuileries." }
  },
  {
    id: 7,
    name: "Palazzo Ravello Cliff Resort",
    city: "Amalfi Coast",
    country: "Italy",
    stars: 5,
    rating: 4.88,
    reviews: 675,
    priceUSD: 1380,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Suspended 350 meters above the Tyrrhenian Sea in a converted 11th-century nobleman's villa with an infinity pool seemingly floating in the clouds.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Lemon Grove Deluxe", multiplier: 1.0 },
      { name: "Tyrrhenian Belvedere Suite", multiplier: 1.45 },
      { name: "Wagner Royal Terrace Suite", multiplier: 2.0 }
    ],
    sampleReview: { author: "Giulia R.", text: "Sunset aperitivos by the cliffside infinity pool are pure magic." }
  },
  {
    id: 8,
    name: "Al Maha Desert Oasis",
    city: "Dubai Desert",
    country: "United Arab Emirates",
    stars: 5,
    rating: 4.86,
    reviews: 920,
    priceUSD: 1190,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Nestled inside the Dubai Desert Conservation Reserve, offering Bedouin-inspired tented pool suites where Arabian oryx roam freely past your deck.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Bedouin Private Pool Suite", multiplier: 1.0 },
      { name: "Royal Dune Two-Bedroom Suite", multiplier: 1.6 },
      { name: "Presidential Oasis Compound", multiplier: 2.2 }
    ],
    sampleReview: { author: "Tariq A.", text: "Falconry at dawn and stargazing from our heated dune pool." }
  },
  {
    id: 9,
    name: "The Little Nell Alpine Lodge",
    city: "Aspen",
    country: "United States",
    stars: 5,
    rating: 4.84,
    reviews: 540,
    priceUSD: 1410,
    image: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Aspen Mountain's only ski-in, ski-out five-star sanctuary, celebrated for its 20,000-bottle wine cellar, heated outdoor pool, and bespoke ski concierge.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Town Side Fireside Room", multiplier: 1.0 },
      { name: "Aspen Mountain Slope Suite", multiplier: 1.48 },
      { name: "Paepcke Penthouse", multiplier: 2.15 }
    ],
    sampleReview: { author: "Harrison B.", text: "Boots warmed to perfection every morning before first chair." }
  },
  {
    id: 10,
    name: "Capella Ubud Rainforest Camp",
    city: "Bali",
    country: "Indonesia",
    stars: 5,
    rating: 4.82,
    reviews: 615,
    priceUSD: 1080,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Hidden between emerald rice terraces and the sacred Wos River, featuring Bill Bensley-designed tented sanctuaries with saltwater plunge pools.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Terrace Rainforest Tent", multiplier: 1.0 },
      { name: "Keliki Valley Pool Tent", multiplier: 1.35 },
      { name: "The Lodge Two-Bedroom", multiplier: 1.9 }
    ],
    sampleReview: { author: "Sophia C.", text: "Listening to the jungle symphony from a hand-hammered copper tub." }
  },
  {
    id: 11,
    name: "The Connaught Mayfair",
    city: "London",
    country: "United Kingdom",
    stars: 5,
    rating: 4.80,
    reviews: 780,
    priceUSD: 1340,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Discreet British aristocracy meets contemporary art in the heart of Mayfair, home to three-Michelin-starred dining and the Aman Spa.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Mayfair King Room", multiplier: 1.0 },
      { name: "Carlos Place Junior Suite", multiplier: 1.45 },
      { name: "The Apartment Penthouse", multiplier: 2.25 }
    ],
    sampleReview: { author: "Arthur P.", text: "The martini trolley at The Connaught Bar is an institution." }
  },
  {
    id: 12,
    name: "Aman Tokyo Skyline Sanctuary",
    city: "Tokyo",
    country: "Japan",
    stars: 5,
    rating: 4.78,
    reviews: 690,
    priceUSD: 1390,
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Occupying the top six floors of the Otemachi Tower, balancing washi paper screens and basalt stone baths with panoramic Mount Fuji views.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Deluxe Palace Garden View", multiplier: 1.0 },
      { name: "Corner Panorama Suite", multiplier: 1.5 },
      { name: "Aman Imperial Sky Suite", multiplier: 2.2 }
    ],
    sampleReview: { author: "Mei L.", text: "A serene Zen sanctuary floating thirty-three floors above Tokyo." }
  },
  {
    id: 13,
    name: "Baur au Lac Lakeside",
    city: "Zurich",
    country: "Switzerland",
    stars: 5,
    rating: 4.76,
    reviews: 510,
    priceUSD: 1260,
    image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Set within its own private parkland on the shores of Lake Zurich with views of the snow-dusted Alps, family-owned since 1844.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Parkview Art Deco Room", multiplier: 1.0 },
      { name: "Lakefront Riviera Suite", multiplier: 1.45 },
      { name: "Grand Canal Penthouse", multiplier: 2.0 }
    ],
    sampleReview: { author: "Stefan W.", text: "Old-world European hospitality executed with Swiss precision." }
  },
  {
    id: 14,
    name: "The Silo Waterfront",
    city: "Cape Town",
    country: "South Africa",
    stars: 5,
    rating: 4.73,
    reviews: 430,
    priceUSD: 1120,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Built inside the historic grain elevator portion of Cape Town's waterfront above MOCAA, featuring pillowed glass windows framing Table Mountain.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Harbour Pillow-Glass Room", multiplier: 1.0 },
      { name: "Table Mountain Duplex Suite", multiplier: 1.45 },
      { name: "The Royal Penthouse", multiplier: 2.1 }
    ],
    sampleReview: { author: "Zara N.", text: "The rooftop glass pool overlooking Table Mountain is extraordinary." }
  },
  {
    id: 15,
    name: "Rosewood Mayakoba Lagoon",
    city: "Riviera Maya",
    country: "Mexico",
    stars: 5,
    rating: 4.70,
    reviews: 645,
    priceUSD: 990,
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Surrounded by emerald freshwater lagoons and white Caribbean sands, offering private boat-access suites and an island holistic spa.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Lagoon Studio Plunge Suite", multiplier: 1.0 },
      { name: "Oceanfront Beachside Villa", multiplier: 1.5 },
      { name: "Founder's Three-Bedroom Villa", multiplier: 2.2 }
    ],
    sampleReview: { author: "Mateo S.", text: "Arriving at our overwater lagoon suite by eco-boat set the tone." }
  },
  {
    id: 16,
    name: "The Lowell Upper East",
    city: "New York",
    country: "United States",
    stars: 5,
    rating: 4.67,
    reviews: 495,
    priceUSD: 1180,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=800&q=80"
    ],
    description: "An intimate residential townhouse sanctuary off Madison Avenue featuring wood-burning fireplaces, landscaped terraces, and timeless Manhattan poise.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Manhattan Townhouse Room", multiplier: 1.0 },
      { name: "Hollywood Terrace Suite", multiplier: 1.5 },
      { name: "The Penthouse at The Lowell", multiplier: 2.3 }
    ],
    sampleReview: { author: "Victoria H.", text: "Feels like a private Upper East Side residence rather than a hotel." }
  },
  {
    id: 17,
    name: "Six Senses Douro Valley",
    city: "Lamego",
    country: "Portugal",
    stars: 4.5,
    rating: 4.63,
    reviews: 572,
    priceUSD: 890,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=800&q=80"
    ],
    description: "A restored 19th-century manor house high above terraced vineyards and the winding Douro River, renowned for organic alchemy spa rituals and vintage port tastings.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Quinta Superior Vineyard Room", multiplier: 1.0 },
      { name: "Riverview Panorama Suite", multiplier: 1.4 },
      { name: "Valley Wine Pool Villa", multiplier: 1.9 }
    ],
    sampleReview: { author: "Diogo F.", text: "Private wine tastings overlooking golden autumn vineyards." }
  },
  {
    id: 18,
    name: "Capella Marina Sanctuary",
    city: "Sentosa Island",
    country: "Singapore",
    stars: 5,
    rating: 4.59,
    reviews: 630,
    priceUSD: 1050,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Set within 30 acres of lush coastal rainforest on Sentosa Island, blending restored 1880s colonial Tanah Merah bungalows with cascading pools.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Premier Rainforest Garden", multiplier: 1.0 },
      { name: "One-Bedroom Garden Pool Villa", multiplier: 1.45 },
      { name: "Colonial Manor Residence", multiplier: 2.1 }
    ],
    sampleReview: { author: "Wei-Lin T.", text: "Peacocks strolling across manicured lawns ten minutes from the city." }
  },
  {
    id: 19,
    name: "Park Hyatt Harbourfront",
    city: "Sydney",
    country: "Australia",
    stars: 4.5,
    rating: 4.55,
    reviews: 710,
    priceUSD: 940,
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Commanding a prime waterfront cove beneath the Sydney Harbour Bridge, with floor-to-ceiling glass balconies facing the Sydney Opera House.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "City Harbour King", multiplier: 1.0 },
      { name: "Opera Deluxe Balcony Suite", multiplier: 1.5 },
      { name: "The Sydney Sundeck Suite", multiplier: 2.25 }
    ],
    sampleReview: { author: "Chloe M.", text: "Front-row views of the Opera House sails illuminated at night." }
  },
  {
    id: 20,
    name: "Fasano Ipanema Oceanfront",
    city: "Rio de Janeiro",
    country: "Brazil",
    stars: 4.5,
    rating: 4.50,
    reviews: 548,
    priceUSD: 820,
    image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1000&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"
    ],
    description: "Designed by Philippe Starck on Avenida Vieira Souto, celebrated for its rooftop infinity pool framing Two Brothers Mountain and Ipanema Beach.",
    facilities: ["Swimming pool", "Free Wi-Fi", "Restaurant", "Spa", "Gym", "Parking"],
    rooms: [
      { name: "Ipanema Courtyard Deluxe", multiplier: 1.0 },
      { name: "Oceanfront Starck Suite", multiplier: 1.48 },
      { name: "Arpoador Penthouse", multiplier: 2.05 }
    ],
    sampleReview: { author: "Rafael G.", text: "The rooftop infinity pool sunset view over Ipanema is iconic." }
  }
];

/* =========================================================
   2. APPLICATION STATE & STORAGE
========================================================= */
const state = {
  favorites: JSON.parse(localStorage.getItem("grandStay_favorites") || "[]"),
  currency: { code: "USD", rate: 1, symbol: "$" },
  carouselIndex: 0,
  carouselTimer: null,
  activeBookingHotel: null,
  activeOfferDiscount: 0
};

// Always ensure hotels are sorted highest-to-lowest rating by default
const sortedByRatingHotels = [...HOTELS_DATA].sort((a, b) => b.rating - a.rating);
const highestRatedHotelId = sortedByRatingHotels[0].id;

/* =========================================================
   3. UTILITY HELPERS
========================================================= */
function formatPrice(usdAmount) {
  const converted = Math.round(usdAmount * state.currency.rate);
  return `${state.currency.symbol}${converted.toLocaleString()}`;
}

function renderStars(starCount) {
  const full = Math.floor(starCount);
  const half = starCount % 1 >= 0.5;
  return "★".repeat(full) + (half ? "½" : "");
}

function showToast(message, iconClass = "fa-circle-check") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid ${iconClass}"></i><span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    toast.style.transition = "all 0.3s ease";
    setTimeout(() => toast.remove(), 300);
  }, 3400);
}

function updateFavoritesBadge() {
  document.getElementById("favCountBadge").textContent = state.favorites.length;
}

function toggleFavorite(hotelId) {
  const idx = state.favorites.indexOf(hotelId);
  const hotel = HOTELS_DATA.find(h => h.id === hotelId);
  if (idx === -1) {
    state.favorites.push(hotelId);
    showToast(`Added "${hotel.name}" to saved sanctuaries`, "fa-heart");
  } else {
    state.favorites.splice(idx, 1);
    showToast(`Removed "${hotel.name}" from saved sanctuaries`, "fa-heart-crack");
  }
  localStorage.setItem("grandStay_favorites", JSON.stringify(state.favorites));
  updateFavoritesBadge();
  renderCarousel();
  applyFiltersAndRender();
}

function getFacilityIcon(facilityName) {
  const map = {
    "Swimming pool": "fa-person-swimming",
    "Free Wi-Fi": "fa-wifi",
    "Restaurant": "fa-utensils",
    "Spa": "fa-spa",
    "Gym": "fa-dumbbell",
    "Parking": "fa-square-parking"
  };
  return map[facilityName] || "fa-check";
}

/* =========================================================
   4. HOTEL CARD TEMPLATE BUILDER
========================================================= */
function createHotelCardHTML(hotel, rankNumber = null) {
  const isFav = state.favorites.includes(hotel.id);
  const isTopRated = hotel.id === highestRatedHotelId;

  return `
    <article class="hotel-card ${isTopRated ? "premium-highlight" : ""}" data-hotel-id="${hotel.id}">
      <div class="hotel-card-media">
        ${isTopRated ? `<span class="premium-badge"><i class="fa-solid fa-crown"></i> PREMIUM #1</span>` : ""}
        ${rankNumber !== null && !isTopRated ? `<span class="rank-pill">Rank #${rankNumber}</span>` : ""}
        <button class="fav-btn ${isFav ? "active" : ""}" data-action="favorite" data-id="${hotel.id}" aria-label="Save Hotel">
          <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
        <img src="${hotel.image}" alt="${hotel.name} in ${hotel.city}, ${hotel.country}" loading="lazy" />
      </div>

      <div class="hotel-card-body">
        <div class="hotel-meta-top">
          <span class="hotel-location">
            <i class="fa-solid fa-location-dot"></i> ${hotel.city}, ${hotel.country}
          </span>
          <span class="hotel-stars" title="${hotel.stars} Star Luxury">${renderStars(hotel.stars)}</span>
        </div>

        <h3 class="hotel-title">${hotel.name}</h3>

        <div class="hotel-rating-row">
          <span class="score-pill">${hotel.rating.toFixed(2)} / 5.0</span>
          <span class="review-count">(${hotel.reviews.toLocaleString()} verified reviews)</span>
        </div>

        <div class="hotel-card-footer">
          <div class="hotel-price">
            <strong>${formatPrice(hotel.priceUSD)}</strong>
            <span>per night (demo)</span>
          </div>
          <div class="card-actions">
            <button class="btn btn-outline-gold btn-sm" data-action="details" data-id="${hotel.id}">View Details</button>
            <button class="btn btn-gold-sm" data-action="book" data-id="${hotel.id}">Book Now</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

/* =========================================================
   5. TOP-RATED HOTELS CAROUSEL (20 HOTELS, AUTO 3s, TOUCH)
========================================================= */
function getSlidesPerView() {
  if (window.innerWidth <= 640) return 1;
  if (window.innerWidth <= 1100) return 2;
  return 3;
}

function renderCarousel() {
  const track = document.getElementById("carouselTrack");
  const dotsContainer = document.getElementById("carouselDots");

  track.innerHTML = sortedByRatingHotels
    .map((hotel, idx) => `<div class="carousel-slide">${createHotelCardHTML(hotel, idx + 1)}</div>`)
    .join("");

  const totalSlides = sortedByRatingHotels.length;
  const visible = getSlidesPerView();
  const maxIndex = Math.max(0, totalSlides - visible);

  if (state.carouselIndex > maxIndex) {
    state.carouselIndex = 0;
  }

  // Render pagination dots for all 20 positions
  dotsContainer.innerHTML = Array.from({ length: maxIndex + 1 })
    .map(
      (_, i) =>
        `<button class="carousel-dot ${i === state.carouselIndex ? "active" : ""}" data-slide="${i}" aria-label="Go to slide ${i + 1}"></button>`
    )
    .join("");

  updateCarouselPosition();
}

function updateCarouselPosition() {
  const track = document.getElementById("carouselTrack");
  const visible = getSlidesPerView();
  const percentage = (100 / visible) * state.carouselIndex;
  track.style.transform = `translateX(-${percentage}%)`;

  document.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === state.carouselIndex);
  });
}

function nextCarouselSlide() {
  const visible = getSlidesPerView();
  const maxIndex = sortedByRatingHotels.length - visible;
  state.carouselIndex = state.carouselIndex >= maxIndex ? 0 : state.carouselIndex + 1;
  updateCarouselPosition();
}

function prevCarouselSlide() {
  const visible = getSlidesPerView();
  const maxIndex = sortedByRatingHotels.length - visible;
  state.carouselIndex = state.carouselIndex <= 0 ? maxIndex : state.carouselIndex - 1;
  updateCarouselPosition();
}

function startCarouselAutoplay() {
  stopCarouselAutoplay();
  state.carouselTimer = setInterval(nextCarouselSlide, 3000);
}

function stopCarouselAutoplay() {
  if (state.carouselTimer) {
    clearInterval(state.carouselTimer);
    state.carouselTimer = null;
  }
}

function initCarouselInteractions() {
  document.getElementById("carouselNextBtn").addEventListener("click", () => {
    nextCarouselSlide();
    startCarouselAutoplay();
  });

  document.getElementById("carouselPrevBtn").addEventListener("click", () => {
    prevCarouselSlide();
    startCarouselAutoplay();
  });

  document.getElementById("carouselDots").addEventListener("click", e => {
    const dot = e.target.closest(".carousel-dot");
    if (!dot) return;
    state.carouselIndex = Number(dot.dataset.slide);
    updateCarouselPosition();
    startCarouselAutoplay();
  });

  const viewport = document.getElementById("carouselViewport");
  viewport.addEventListener("mouseenter", stopCarouselAutoplay);
  viewport.addEventListener("mouseleave", startCarouselAutoplay);

  // Touch / Swipe Support
  let touchStartX = 0;
  viewport.addEventListener("touchstart", e => {
    touchStartX = e.changedTouches[0].screenX;
    stopCarouselAutoplay();
  }, { passive: true });

  viewport.addEventListener("touchend", e => {
    const diff = touchStartX - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 45) {
      diff > 0 ? nextCarouselSlide() : prevCarouselSlide();
    }
    startCarouselAutoplay();
  }, { passive: true });

  window.addEventListener("resize", () => {
    renderCarousel();
  });
}

/* =========================================================
   6. FILTERING, SEARCHING & SORTING ENGINE
========================================================= */
function renderSkeletonCards(count = 6) {
  const grid = document.getElementById("hotelsGrid");
  grid.innerHTML = Array.from({ length: count })
    .map(
      () => `
      <div class="skeleton-card">
        <div class="skeleton-img"></div>
        <div class="skeleton-body">
          <div class="skeleton-line w-60"></div>
          <div class="skeleton-line w-85"></div>
          <div class="skeleton-line w-40"></div>
        </div>
      </div>
    `
    )
    .join("");
}

function applyFiltersAndRender() {
  const nameQuery = document.getElementById("filterHotelName").value.trim().toLowerCase();
  const destQuery = document.getElementById("filterDestination").value.trim().toLowerCase();
  const maxPrice = Number(document.getElementById("filterMaxPrice").value);
  const minRating = Number(document.getElementById("filterMinRating").value);
  const starFilter = document.getElementById("filterStars").value;
  const sortBy = document.getElementById("sortHotels").value;
  const favOnly = document.getElementById("filterFavoritesOnly").checked;

  let filtered = HOTELS_DATA.filter(hotel => {
    const matchesName = hotel.name.toLowerCase().includes(nameQuery);
    const matchesDest =
      hotel.city.toLowerCase().includes(destQuery) ||
      hotel.country.toLowerCase().includes(destQuery);
    const matchesPrice = hotel.priceUSD <= maxPrice;
    const matchesRating = hotel.rating >= minRating;
    const matchesStars =
      starFilter === "all"
        ? true
        : starFilter === "5"
        ? hotel.stars === 5
        : hotel.stars < 5;
    const matchesFav = !favOnly || state.favorites.includes(hotel.id);

    return matchesName && matchesDest && matchesPrice && matchesRating && matchesStars && matchesFav;
  });

  // Sort results
  if (sortBy === "rating-desc") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.priceUSD - b.priceUSD);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.priceUSD - a.priceUSD);
  }

  const grid = document.getElementById("hotelsGrid");
  document.getElementById("resultsCountText").textContent = `Showing ${filtered.length} of ${HOTELS_DATA.length} properties`;

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <i class="fa-solid fa-compass gold-text" style="font-size: 2.2rem; margin-bottom: 12px;"></i>
        <h3>No Sanctuaries Match Your Criteria</h3>
        <p style="color: var(--text-muted); margin: 8px 0 20px;">Adjust your price ceiling, star rating, or destination filter.</p>
        <button class="btn btn-gold" onclick="document.getElementById('resetFiltersBtn').click()">Restore All 20 Hotels</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(hotel => createHotelCardHTML(hotel)).join("");
}

/* =========================================================
   7. HOTEL DETAILS MODAL & BOOKING WORKFLOW
========================================================= */
function openHotelDetailModal(hotelId) {
  const hotel = HOTELS_DATA.find(h => h.id === hotelId);
  if (!hotel) return;

  const modal = document.getElementById("hotelDetailModal");
  const container = document.getElementById("hotelDetailContent");

  container.innerHTML = `
    <span class="section-tag">${hotel.city.toUpperCase()}, ${hotel.country.toUpperCase()} • ${renderStars(hotel.stars)}</span>
    <h2 class="modal-title">${hotel.name}</h2>
    <p class="modal-subtitle">
      <span class="score-pill">${hotel.rating.toFixed(2)} / 5.0</span>
      &nbsp; Based on ${hotel.reviews.toLocaleString()} verified guest reviews (Demonstration Data)
    </p>

    <div class="detail-gallery">
      <img src="${hotel.image}" alt="${hotel.name}" class="detail-main-img" />
      <div class="detail-side-imgs">
        <img src="${hotel.gallery[0]}" alt="${hotel.name} Suite" />
        <img src="${hotel.gallery[1]}" alt="${hotel.name} Amenities" />
      </div>
    </div>

    <div class="detail-grid">
      <div>
        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-bottom: 10px;">About the Sanctuary</h3>
        <p style="color: var(--text-muted);">${hotel.description}</p>

        <h3 style="font-family: var(--font-serif); font-size: 1.5rem; margin-top: 24px;">World-Class Facilities</h3>
        <div class="facilities-list">
          ${hotel.facilities
            .map(
              fac => `
            <div class="facility-chip">
              <i class="fa-solid ${getFacilityIcon(fac)}"></i>
              <span>${fac}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <h3 style="font-family: var(--font-serif); font-size: 1.5rem;">Accommodation Tiers</h3>
        <div class="room-tiers">
          ${hotel.rooms
            .map(
              room => `
            <div class="room-tier-card">
              <div>
                <strong>${room.name}</strong>
                <div style="font-size: 0.8rem; color: var(--text-muted);">Includes daily breakfast & spa access</div>
              </div>
              <strong class="gold-text">${formatPrice(hotel.priceUSD * room.multiplier)} / night</strong>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <aside class="detail-sidebar-card">
        <span style="font-size: 0.78rem; color: var(--gold-primary); letter-spacing: 0.12em; font-weight: 700;">DIRECT PARTNER RATE</span>
        <div style="font-size: 2rem; font-weight: 700; margin: 6px 0;">
          ${formatPrice(hotel.priceUSD)} <span style="font-size: 0.85rem; font-weight: 400; color: var(--text-muted);">/ night</span>
        </div>
        <p style="font-size: 0.84rem; color: var(--text-muted); margin-bottom: 18px;">
          Complimentary suite upgrade upon availability and flexible cancellation.
        </p>

        <button class="btn btn-gold w-100" id="detailModalBookBtn">
          <i class="fa-regular fa-calendar-check"></i> Reserve This Sanctuary
        </button>

        <div class="guest-review-box">
          <div class="gold-text" style="margin-bottom: 4px;">★★★★★ Verified Guest Highlight</div>
          <p style="font-style: italic; color: #e2e8f0;">"${hotel.sampleReview.text}"</p>
          <small style="color: var(--text-muted); display: block; margin-top: 6px;">— ${hotel.sampleReview.author}</small>
        </div>
      </aside>
    </div>
  `;

  document.getElementById("detailModalBookBtn").addEventListener("click", () => {
    closeModal(modal);
    openBookingModal(hotel.id);
  });

  openModal(modal);
}

function openBookingModal(hotelId) {
  const hotel = HOTELS_DATA.find(h => h.id === hotelId);
  if (!hotel) return;

  state.activeBookingHotel = hotel;
  document.getElementById("bookingHotelTitle").textContent = hotel.name;
  document.getElementById("bookingHotelMeta").textContent = `${hotel.city}, ${hotel.country} • ${hotel.rating.toFixed(2)}★ Rating`;

  const roomSelect = document.getElementById("bookRoomType");
  roomSelect.innerHTML = hotel.rooms
    .map(
      (r, index) =>
        `<option value="${index}" data-mult="${r.multiplier}">${r.name} (${formatPrice(hotel.priceUSD * r.multiplier)}/night)</option>`
    )
    .join("");

  // Sync dates from Hero search bar if available
  const heroIn = document.getElementById("heroCheckIn").value;
  const heroOut = document.getElementById("heroCheckOut").value;
  if (heroIn) document.getElementById("bookCheckIn").value = heroIn;
  if (heroOut) document.getElementById("bookCheckOut").value = heroOut;

  recalculateBookingSummary();
  openModal(document.getElementById("bookingModal"));
}

function recalculateBookingSummary() {
  if (!state.activeBookingHotel) return;

  const checkInVal = document.getElementById("bookCheckIn").value;
  const checkOutVal = document.getElementById("bookCheckOut").value;
  const roomSelect = document.getElementById("bookRoomType");
  const mult = Number(roomSelect.options[roomSelect.selectedIndex]?.dataset.mult || 1);

  let nights = 1;
  if (checkInVal && checkOutVal) {
    const diff = (new Date(checkOutVal) - new Date(checkInVal)) / (1000 * 60 * 60 * 24);
    nights = diff >= 1 ? Math.round(diff) : 1;
  }

  const nightlyUSD = state.activeBookingHotel.priceUSD * mult;
  const discountFactor = 1 - state.activeOfferDiscount;
  const totalUSD = nightlyUSD * nights * 1.12 * discountFactor;

  document.getElementById("summaryNights").textContent = `${nights} Night${nights > 1 ? "s" : ""}`;
  document.getElementById("summaryNightly").textContent = formatPrice(nightlyUSD);
  document.getElementById("summaryTotal").textContent =
    formatPrice(totalUSD) + (state.activeOfferDiscount > 0 ? " (20% Offer Applied)" : "");
}

function openModal(modalEl) {
  modalEl.classList.add("open");
  modalEl.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal(modalEl) {
  modalEl.classList.remove("open");
  modalEl.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

/* =========================================================
   8. INITIALIZATION & EVENT LISTENERS
========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Hide Preloader smoothly
  setTimeout(() => {
    document.getElementById("preloader").classList.add("hidden");
  }, 600);

  // Set default dates (Tomorrow + 3 nights)
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const checkout = new Date(today);
  checkout.setDate(today.getDate() + 4);

  const fmtDate = d => d.toISOString().split("T")[0];
  document.getElementById("heroCheckIn").value = fmtDate(tomorrow);
  document.getElementById("heroCheckOut").value = fmtDate(checkout);
  document.getElementById("bookCheckIn").value = fmtDate(tomorrow);
  document.getElementById("bookCheckOut").value = fmtDate(checkout);

  // Initialize Favorites, Carousel, and Skeleton-to-Cards load
  updateFavoritesBadge();
  renderCarousel();
  initCarouselInteractions();
  startCarouselAutoplay();

  renderSkeletonCards(6);
  setTimeout(() => {
    applyFiltersAndRender();
  }, 450);

  // Sticky Header Scroll Behavior
  const header = document.getElementById("mainHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });

  // Mobile Hamburger Navigation
  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  hamburger.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  // Currency Selector
  document.getElementById("currencySelector").addEventListener("change", e => {
    const opt = e.target.options[e.target.selectedIndex];
    state.currency = {
      code: opt.value,
      rate: Number(opt.dataset.rate),
      symbol: opt.dataset.symbol
    };
    renderCarousel();
    applyFiltersAndRender();
    recalculateBookingSummary();
    showToast(`Display currency updated to ${state.currency.code}`, "fa-coins");
  });

  // Language Selector Feedback
  document.getElementById("languageSelector").addEventListener("change", e => {
    showToast(`Interface language set to ${e.target.value}`, "fa-globe");
  });

  // Hero Search Form -> Syncs with Catalogue Filters & Scrolls smoothly
  document.getElementById("heroSearchForm").addEventListener("submit", e => {
    e.preventDefault();
    const dest = document.getElementById("heroDestination").value.trim();
    const checkIn = document.getElementById("heroCheckIn").value;
    const checkOut = document.getElementById("heroCheckOut").value;

    if (checkIn && checkOut && new Date(checkOut) <= new Date(checkIn)) {
      showToast("Check-out date must be after check-in date.", "fa-triangle-exclamation");
      return;
    }

    document.getElementById("filterDestination").value = dest;
    applyFiltersAndRender();
    document.getElementById("hotels").scrollIntoView({ behavior: "smooth" });
    showToast(dest ? `Showing luxury stays in "${dest}"` : "Showing all 20 available sanctuaries");
  });

  // Live Filter & Sort Controls
  ["filterHotelName", "filterDestination"].forEach(id => {
    document.getElementById(id).addEventListener("input", applyFiltersAndRender);
  });

  document.getElementById("filterMaxPrice").addEventListener("input", e => {
    document.getElementById("priceRangeLabel").textContent = formatPrice(Number(e.target.value));
    applyFiltersAndRender();
  });

  ["filterMinRating", "filterStars", "sortHotels", "filterFavoritesOnly"].forEach(id => {
    document.getElementById(id).addEventListener("change", applyFiltersAndRender);
  });

  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    document.getElementById("filterHotelName").value = "";
    document.getElementById("filterDestination").value = "";
    document.getElementById("filterMaxPrice").value = 2500;
    document.getElementById("priceRangeLabel").textContent = formatPrice(2500);
    document.getElementById("filterMinRating").value = "0";
    document.getElementById("filterStars").value = "all";
    document.getElementById("sortHotels").value = "rating-desc";
    document.getElementById("filterFavoritesOnly").checked = false;
    applyFiltersAndRender();
    showToast("All filters reset to default");
  });

  // Header Favorites Shortcut Button
  document.getElementById("favoritesToggleBtn").addEventListener("click", () => {
    const favCheckbox = document.getElementById("filterFavoritesOnly");
    favCheckbox.checked = !favCheckbox.checked;
    applyFiltersAndRender();
    document.getElementById("hotels").scrollIntoView({ behavior: "smooth" });
  });

  // Event Delegation for Card Actions (Favorite, View Details, Book Now)
  document.body.addEventListener("click", e => {
    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;

    const action = actionBtn.dataset.action;
    const hotelId = Number(actionBtn.dataset.id);

    if (action === "favorite") toggleFavorite(hotelId);
    if (action === "details") openHotelDetailModal(hotelId);
    if (action === "book") openBookingModal(hotelId);
  });

  // Destination Cards Quick Filter
  document.querySelectorAll(".destination-card").forEach(card => {
    card.addEventListener("click", () => {
      const dest = card.dataset.destination;
      document.getElementById("filterDestination").value = dest;
      applyFiltersAndRender();
      document.getElementById("hotels").scrollIntoView({ behavior: "smooth" });
      showToast(`Filtered by destination: ${dest}`, "fa-location-dot");
    });
  });

  // Exclusive Offers Claim Buttons
  document.querySelectorAll(".apply-offer-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      state.activeOfferDiscount = 0.2;
      showToast(`Privilege code ${btn.dataset.offer} activated (20% savings applied at checkout)`, "fa-gem");
      document.getElementById("hotels").scrollIntoView({ behavior: "smooth" });
    });
  });

  // Booking Form Dynamic Recalculation & Validation
  ["bookCheckIn", "bookCheckOut", "bookRoomType"].forEach(id => {
    document.getElementById(id).addEventListener("change", recalculateBookingSummary);
  });

  document.getElementById("bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    let valid = true;

    const fullName = document.getElementById("bookFullName").value.trim();
    const email = document.getElementById("bookEmail").value.trim();
    const checkIn = document.getElementById("bookCheckIn").value;
    const checkOut = document.getElementById("bookCheckOut").value;

    document.querySelectorAll(".field-error").forEach(el => (el.textContent = ""));

    if (fullName.length < 3) {
      document.getElementById("errFullName").textContent = "Please enter your full name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("errEmail").textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (!checkIn) {
      document.getElementById("errCheckIn").textContent = "Check-in date is required.";
      valid = false;
    }
    if (!checkOut || new Date(checkOut) <= new Date(checkIn)) {
      document.getElementById("errCheckOut").textContent = "Check-out must be after check-in.";
      valid = false;
    }

    if (!valid) return;

    closeModal(document.getElementById("bookingModal"));
    showToast(`Reservation confirmed for ${state.activeBookingHotel.name}! Confirmation sent to ${email}.`, "fa-crown");
    e.target.reset();
  });

  // Newsletter Validation
  document.getElementById("newsletterForm").addEventListener("submit", e => {
    e.preventDefault();
    const emailInput = document.getElementById("newsletterEmail");
    const errorEl = document.getElementById("newsletterError");
    const email = emailInput.value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errorEl.textContent = "Please enter a valid email address to join the Private Dispatch.";
      return;
    }

    errorEl.textContent = "";
    emailInput.value = "";
    showToast("Welcome to GRAND STAY Private Dispatch.", "fa-envelope-open-text");
  });

  // Auth Modal Triggers
  const authModal = document.getElementById("authModal");
  document.getElementById("authModalBtn").addEventListener("click", () => openModal(authModal));
  document.getElementById("mobileAuthBtn").addEventListener("click", () => {
    navMenu.classList.remove("open");
    openModal(authModal);
  });

  document.getElementById("authForm").addEventListener("submit", e => {
    e.preventDefault();
    closeModal(authModal);
    showToast("Signed in to GRAND STAY Private Member Portal.", "fa-crown");
    e.target.reset();
  });

  // Modal Close Controls & Backdrop Clicks
  document.getElementById("closeDetailModal").addEventListener("click", () =>
    closeModal(document.getElementById("hotelDetailModal"))
  );
  document.getElementById("closeBookingModal").addEventListener("click", () =>
    closeModal(document.getElementById("bookingModal"))
  );
  document.getElementById("closeAuthModal").addEventListener("click", () =>
    closeModal(authModal)
  );

  document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", e => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach(m => closeModal(m));
    }
  });
});