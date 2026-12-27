export type AtelierCategory = "All" | "Seating" | "Tables" | "Storage" | "Lighting";

export interface AtelierFinish {
  name: string;
  hex: string;
}

export interface AtelierProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<AtelierCategory, "All">;
  price: number;
  image: string;
  badge?: string;
  description: string;
  dimensions: string;
  materials: string;
  finishes: AtelierFinish[];
}

export const ATELIER_CATEGORIES: AtelierCategory[] = [
  "All",
  "Seating",
  "Tables",
  "Storage",
  "Lighting",
];

export const ATELIER_PRODUCTS: AtelierProduct[] = [
  {
    id: "an-solis-chair",
    name: "Solis Lounge Chair",
    subtitle: "Solid European Oak & Belgian Linen",
    category: "Seating",
    price: 1890,
    image: "/images/demos/atelier-nord/solis-chair.jpg",
    badge: "Signature Piece",
    description:
      "Hand-shaped solid oak frame paired with generous oatmeal linen cushions. Engineered with traditional mortise-and-tenon joinery for decades of quiet comfort.",
    dimensions: "W 74 cm × D 81 cm × H 76 cm",
    materials: "FSC-certified European oak, 100% Belgian flax linen",
    finishes: [
      { name: "Natural Soap Oak", hex: "#D4BE9E" },
      { name: "Smoked Oak", hex: "#6B5642" },
      { name: "Warm Walnut", hex: "#4D3B2C" },
    ],
  },
  {
    id: "an-lund-table",
    name: "Lund Architectural Dining Table",
    subtitle: "Solid Ash Wood · Seats 6–8",
    category: "Tables",
    price: 3450,
    image: "/images/demos/atelier-nord/lund-table.jpg",
    badge: "Bestseller",
    description:
      "A calm centerpiece for daily gatherings. Features a softly chamfered solid ash tabletop resting on sculptural tapered legs with zero visible hardware.",
    dimensions: "L 220 cm × W 95 cm × H 74 cm",
    materials: "Kiln-dried Danish ash, matte plant-oil finish",
    finishes: [
      { name: "White-Oiled Ash", hex: "#E4D7C3" },
      { name: "Natural Oak", hex: "#C8AF8C" },
      { name: "Espresso Ash", hex: "#3B332C" },
    ],
  },
  {
    id: "an-nordic-sofa",
    name: "Fjord Low-Profile Sofa",
    subtitle: "3-Seater in Heavyweight Cream Bouclé",
    category: "Seating",
    price: 4200,
    image: "/images/demos/atelier-nord/fjord-sofa.jpg",
    badge: "New Arrival",
    description:
      "Low-slung architectural proportions upholstered in tactile wool-blend bouclé, supported by recessed solid oak plinth legs.",
    dimensions: "W 235 cm × D 96 cm × H 72 cm",
    materials: "Wool-blend bouclé, solid oak base, feather-wrapped core",
    finishes: [
      { name: "Chalk Bouclé", hex: "#F2EFE8" },
      { name: "Warm Sand", hex: "#D8CEBE" },
      { name: "Moss Linen", hex: "#7E8871" },
    ],
  },
  {
    id: "an-bergen-credenza",
    name: "Bergen Slatted Credenza",
    subtitle: "Smoked Oak & Brushed Brass",
    category: "Storage",
    price: 2890,
    image: "/images/demos/atelier-nord/bergen-credenza.jpg",
    badge: "Handcrafted",
    description:
      "Rhythmic vertical oak slats conceal adjustable interior shelving and soft-close drawers, finished with hand-turned brushed brass pulls.",
    dimensions: "W 180 cm × D 45 cm × H 76 cm",
    materials: "Smoked European oak, solid brushed brass",
    finishes: [
      { name: "Smoked Oak", hex: "#6B5642" },
      { name: "Natural Oak", hex: "#D4BE9E" },
    ],
  },
  {
    id: "an-krono-atelier",
    name: "Krono Reading Armchair",
    subtitle: "Curved Backrest & Saddle Leather",
    category: "Seating",
    price: 1650,
    image: "/images/demos/atelier-nord/krono-chair.jpg",
    description:
      "Designed for quiet reading corners, featuring a steam-bent solid timber backrest and supportive low-sheen linen upholstery.",
    dimensions: "W 68 cm × D 72 cm × H 79 cm",
    materials: "Steam-bent oak, organic cotton-linen weave",
    finishes: [
      { name: "Oatmeal & Oak", hex: "#DDD4C4" },
      { name: "Olive & Smoked Oak", hex: "#465441" },
    ],
  },
  {
    id: "an-tallow-coffee",
    name: "Vester Plinth Coffee Table",
    subtitle: "Low Architectural Living Table",
    category: "Tables",
    price: 1280,
    image: "/images/demos/atelier-nord/vester-table.jpg",
    description:
      "Clean geometric silhouette with mitered edge joinery and an understated recessed shadow gap.",
    dimensions: "L 130 cm × W 70 cm × H 34 cm",
    materials: "Solid European oak, natural matte wax",
    finishes: [
      { name: "Natural Oak", hex: "#D4BE9E" },
      { name: "Smoked Oak", hex: "#6B5642" },
    ],
  },
  {
    id: "an-alba-lamp",
    name: "Alba Stoneware Table Lamp",
    subtitle: "Turned Ceramic & Pleated Linen Shade",
    category: "Lighting",
    price: 490,
    image: "/images/demos/atelier-nord/alba-lamp.jpg",
    badge: "Studio Edition",
    description:
      "Wheel-thrown stoneware base with raw mineral texture, topped with a warm hand-pleated linen shade that casts soft evening light.",
    dimensions: "Ø 34 cm × H 48 cm",
    materials: "Raw stoneware clay, Belgian linen, braided textile cord",
    finishes: [
      { name: "Raw Chalk", hex: "#EAE4D7" },
      { name: "Warm Clay", hex: "#A88B73" },
    ],
  },
  {
    id: "an-nord-shelf",
    name: "Skagen Modular Bookshelf",
    subtitle: "Open Architectural Shelving System",
    category: "Storage",
    price: 2150,
    image: "/images/demos/atelier-nord/skagen-shelf.jpg",
    description:
      "Airy upright timber columns paired with deep solid wood shelves for art books, ceramics, and everyday objects.",
    dimensions: "W 160 cm × D 36 cm × H 185 cm",
    materials: "Solid European ash, concealed brass pins",
    finishes: [
      { name: "White-Oiled Ash", hex: "#E4D7C3" },
      { name: "Smoked Oak", hex: "#6B5642" },
    ],
  },
];
