
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact wireless earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancellation", "8-hour battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "nova-watch",
    name: "Nova Watch",
    tagline: "Smart technology for everyday life.",
    price: 199,
    category: "Wearables",
    emoji: "⌚",
    accent: "#ff8c69",
    description:
      "A stylish smartwatch that helps you stay connected and track your daily activities.",
    specs: ["AMOLED display", "Heart-rate tracking", "Water resistant", "7-day battery"],
  },
  {
    id: "orbit-speaker",
    name: "Orbit Speaker",
    tagline: "Big sound in a compact design.",
    price: 149,
    category: "Audio",
    emoji: "🔊",
    accent: "#46b8a9",
    description:
      "A portable Bluetooth speaker delivering clear audio for indoor and outdoor listening.",
    specs: ["Bluetooth 5.3", "12-hour battery", "Portable design", "Water resistant"],
  },
  {
    id: "flex-pack",
    name: "Flex Pack",
    tagline: "Carry everything you need in style.",
    price: 79,
    category: "Gadgets",
    emoji: "🎒",
    accent: "#d49b51",
    description:
      "A versatile everyday backpack with smart storage compartments and a comfortable design.",
    specs: ["20L capacity", "Laptop compartment", "Water-resistant fabric", "Multiple pockets"],
  },
  {
    id: "street-kicks",
    name: "Street Kicks",
    tagline: "Classic style meets everyday comfort.",
    price: 109,
    category: "Sneakers",
    emoji: "👟",
    accent: "#db79a9",
    description:
      "Comfortable casual sneakers designed for everyday wear and street-style outfits.",
    specs: ["Breathable fabric", "Rubber outsole", "Cushioned footbed", "Lightweight design"],
  },
  {
    id: "power-bank",
    name: "Power Bank",
    tagline: "Stay charged wherever you go.",
    price: 59,
    category: "Gadgets",
    emoji: "🔋",
    accent: "#64a7d8",
    description:
      "A compact portable charger that keeps your devices powered while travelling.",
    specs: ["20000mAh capacity", "Fast charging", "USB-C output", "LED battery indicator"],
  },
  {
    id: "fit-band",
    name: "Fit Band",
    tagline: "Simple fitness tracking for every day.",
    price: 69,
    category: "Wearables",
    emoji: "⌚",
    accent: "#8fbd78",
    description:
      "A lightweight fitness band that tracks daily activity and helps monitor your routine.",
    specs: ["Activity tracking", "Sleep tracking", "Color display", "Long battery life"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}
