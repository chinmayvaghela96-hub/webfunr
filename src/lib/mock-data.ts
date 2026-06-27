import type {
  Product,
  AIDesignBrief,
  Room3D,
  NavItem,
} from "./types";

// ──────────────────────────────────────────────
// Navigation
// ──────────────────────────────────────────────

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Design Studio", href: "/studio" },
  { label: "Catalog", href: "/catalog" },
  { label: "About", href: "/about" },
];

// ──────────────────────────────────────────────
// Products
// ──────────────────────────────────────────────

export const PRODUCTS: Product[] = [
  {
    id: "prod-001",
    name: "Aura Lounge Sofa",
    brand: "Möbius Living",
    price: 3_299,
    currency: "USD",
    category: "seating",
    description:
      "A sculptural three-seater with hand-tufted bouclé upholstery and a powder-coated steel frame. Designed for long conversations.",
    dimensions: { width: 220, height: 78, depth: 95, unit: "cm" },
    material: "Bouclé / Steel",
    colorHex: "#E8DDD3",
    imageUrl: "/images/aura-sofa.jpg",
    rating: 4.8,
    reviewCount: 124,
    inStock: true,
  },
  {
    id: "prod-002",
    name: "Solstice Dining Table",
    brand: "Norden Craft",
    price: 2_450,
    currency: "USD",
    category: "tables",
    description:
      "Solid walnut tabletop on a geometric brass base. Seats six comfortably. Each grain pattern is one of a kind.",
    dimensions: { width: 180, height: 76, depth: 90, unit: "cm" },
    material: "Walnut / Brass",
    colorHex: "#5C3D2E",
    imageUrl: "/images/solstice-table.jpg",
    rating: 4.9,
    reviewCount: 87,
    inStock: true,
  },
  {
    id: "prod-003",
    name: "Halo Arc Floor Lamp",
    brand: "Lumière Atelier",
    price: 899,
    currency: "USD",
    category: "lighting",
    description:
      "A sweeping arc floor lamp with a hand-blown frosted glass shade. Casts a warm, diffused glow across any room.",
    dimensions: { width: 45, height: 195, depth: 45, unit: "cm" },
    material: "Brushed Nickel / Glass",
    colorHex: "#C4B8A9",
    imageUrl: "/images/halo-lamp.jpg",
    rating: 4.7,
    reviewCount: 203,
    inStock: true,
  },
  {
    id: "prod-004",
    name: "Zenith Bookshelf",
    brand: "Möbius Living",
    price: 1_750,
    currency: "USD",
    category: "storage",
    description:
      "Asymmetric open shelving in oiled oak with blackened steel supports. A statement piece that organizes beautifully.",
    dimensions: { width: 120, height: 200, depth: 35, unit: "cm" },
    material: "Oak / Steel",
    colorHex: "#A0896C",
    imageUrl: "/images/zenith-shelf.jpg",
    rating: 4.6,
    reviewCount: 56,
    inStock: true,
  },
  {
    id: "prod-005",
    name: "Cumulus Accent Chair",
    brand: "Norden Craft",
    price: 1_199,
    currency: "USD",
    category: "seating",
    description:
      "Cloud-soft sherpa upholstery on a curved beechwood frame. The perfect reading nook companion.",
    dimensions: { width: 82, height: 85, depth: 78, unit: "cm" },
    material: "Sherpa / Beechwood",
    colorHex: "#F5F0EB",
    imageUrl: "/images/cumulus-chair.jpg",
    rating: 4.9,
    reviewCount: 312,
    inStock: true,
  },
  {
    id: "prod-006",
    name: "Ondra Coffee Table",
    brand: "Lumière Atelier",
    price: 980,
    currency: "USD",
    category: "tables",
    description:
      "Organic-shaped travertine top on a fluted plaster pedestal. A tactile centrepiece inspired by coastal geology.",
    dimensions: { width: 110, height: 38, depth: 65, unit: "cm" },
    material: "Travertine / Plaster",
    colorHex: "#D9CEBC",
    imageUrl: "/images/ondra-table.jpg",
    rating: 4.8,
    reviewCount: 91,
    inStock: false,
  },
  {
    id: "prod-007",
    name: "Rune Pendant Light",
    brand: "Lumière Atelier",
    price: 650,
    currency: "USD",
    category: "lighting",
    description:
      "Hand-woven rattan pendant with an inner linen diffuser. Creates a warm, patterned shadow play at dusk.",
    dimensions: { width: 55, height: 40, depth: 55, unit: "cm" },
    material: "Rattan / Linen",
    colorHex: "#BEA98E",
    imageUrl: "/images/rune-pendant.jpg",
    rating: 4.5,
    reviewCount: 148,
    inStock: true,
  },
  {
    id: "prod-008",
    name: "Terra Ceramic Vase Set",
    brand: "Norden Craft",
    price: 320,
    currency: "USD",
    category: "decor",
    description:
      "Set of three hand-thrown stoneware vases in earthy glazes. Each piece varies slightly — no two sets are alike.",
    dimensions: { width: 15, height: 30, depth: 15, unit: "cm" },
    material: "Stoneware",
    colorHex: "#8B7355",
    imageUrl: "/images/terra-vases.jpg",
    rating: 4.7,
    reviewCount: 67,
    inStock: true,
  },
];

// ──────────────────────────────────────────────
// AI Design Brief
// ──────────────────────────────────────────────

export const MOCK_DESIGN_BRIEF: AIDesignBrief = {
  id: "brief-001",
  roomType: "living-room",
  style: "scandinavian",
  colorPalette: ["#E8DDD3", "#5C3D2E", "#A0896C", "#F5F0EB", "#2C2C2C"],
  summary:
    "A warm Scandinavian living room anchored by natural materials and a neutral palette. The design balances open space with curated comfort — clean lines meet tactile textures for a space that feels both serene and lived-in.",
  furnitureRecommendations: [
    {
      productId: "prod-001",
      placement: "Centered facing the window wall",
      reason:
        "The Aura Lounge Sofa's low profile preserves sightlines while its bouclé upholstery adds warmth.",
    },
    {
      productId: "prod-006",
      placement: "In front of the sofa",
      reason:
        "The Ondra Coffee Table's organic shape softens the room's geometry and echoes natural coastal tones.",
    },
    {
      productId: "prod-003",
      placement: "Beside the sofa, right side",
      reason:
        "The Halo Arc Lamp provides ambient reading light without cluttering floor space.",
    },
    {
      productId: "prod-005",
      placement: "Corner by the window",
      reason:
        "The Cumulus Accent Chair creates a cozy reading nook with natural daylight.",
    },
  ],
  estimatedBudget: 6_378,
  currency: "USD",
  moodKeywords: ["serene", "tactile", "airy", "warm", "intentional"],
};

// ──────────────────────────────────────────────
// 3D Room
// ──────────────────────────────────────────────

export const MOCK_ROOM_3D: Room3D = {
  id: "room-001",
  name: "Modern Living Room",
  dimensions: { width: 8, height: 3, depth: 6 },
  cameraPosition: [6, 4, 6],
  cameraTarget: [0, 0, 0],
  objects: [
    {
      id: "floor",
      type: "plane",
      position: [0, 0, 0],
      rotation: [-Math.PI / 2, 0, 0],
      scale: [8, 6, 1],
      color: "#E8E0D8",
      label: "Floor",
    },
    {
      id: "wall-back",
      type: "plane",
      position: [0, 1.5, -3],
      rotation: [0, 0, 0],
      scale: [8, 3, 1],
      color: "#F5F0EB",
      label: "Back Wall",
    },
    {
      id: "wall-left",
      type: "plane",
      position: [-4, 1.5, 0],
      rotation: [0, Math.PI / 2, 0],
      scale: [6, 3, 1],
      color: "#EDE7DF",
      label: "Left Wall",
    },
    {
      id: "wall-right",
      type: "plane",
      position: [4, 1.5, 0],
      rotation: [0, -Math.PI / 2, 0],
      scale: [6, 3, 1],
      color: "#EDE7DF",
      label: "Right Wall",
    },
    {
      id: "sofa-placeholder",
      type: "box",
      position: [0, 0.4, -1.5],
      rotation: [0, 0, 0],
      scale: [2.2, 0.8, 0.95],
      color: "#C4B8A9",
      label: "Sofa",
    },
    {
      id: "coffee-table-placeholder",
      type: "box",
      position: [0, 0.2, 0.2],
      rotation: [0, 0, 0],
      scale: [1.1, 0.38, 0.65],
      color: "#A0896C",
      label: "Coffee Table",
    },
    {
      id: "lamp-placeholder",
      type: "cylinder",
      position: [1.8, 0.95, -1.5],
      rotation: [0, 0, 0],
      scale: [0.08, 1.9, 0.08],
      color: "#D4C9B8",
      label: "Floor Lamp",
    },
  ],
  ambientLightIntensity: 0.6,
  directionalLightPosition: [5, 8, 5],
};
