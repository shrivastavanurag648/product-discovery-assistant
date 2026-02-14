export interface Product {
  id: string
  name: string
  brand: string
  category: string
  price: number
  rating: number
  reviewCount: number
  description: string
  features: string[]
  tags: string[]
  image: string
  inStock: boolean
}

export const products: Product[] = [
  {
    id: "1",
    name: "Studio Pro Wireless Headphones",
    brand: "Aura",
    category: "Audio",
    price: 349,
    rating: 4.8,
    reviewCount: 2341,
    description:
      "Premium over-ear wireless headphones with active noise cancellation, spatial audio, and 40-hour battery life. Crafted with memory foam cushions and a lightweight titanium frame.",
    features: [
      "Active Noise Cancellation",
      "Spatial Audio",
      "40hr Battery",
      "USB-C Fast Charge",
      "Bluetooth 5.3",
    ],
    tags: ["wireless", "noise-cancelling", "premium", "over-ear", "music", "work"],
    image: "/images/products/wireless-headphones.jpg",
    inStock: true,
  },
  {
    id: "2",
    name: "Apex Ultra Smartwatch",
    brand: "Chronos",
    category: "Wearables",
    price: 599,
    rating: 4.7,
    reviewCount: 1876,
    description:
      "Advanced smartwatch with titanium case, always-on AMOLED display, health monitoring suite, and 7-day battery life. Water resistant to 100m.",
    features: [
      "Heart Rate + ECG",
      "GPS + Compass",
      "7-Day Battery",
      "Titanium Case",
      "100m Water Resistant",
    ],
    tags: ["smartwatch", "fitness", "health", "premium", "titanium", "sports"],
    image: "/images/products/smartwatch.jpg",
    inStock: true,
  },
  {
    id: "3",
    name: "Resonance 360 Speaker",
    brand: "Sonance",
    category: "Audio",
    price: 199,
    rating: 4.6,
    reviewCount: 3102,
    description:
      "360-degree portable Bluetooth speaker with deep bass, 24-hour battery, and IP67 waterproof rating. Perfect for outdoor adventures.",
    features: [
      "360-Degree Sound",
      "24hr Battery",
      "IP67 Waterproof",
      "Bluetooth 5.2",
      "USB-C Charging",
    ],
    tags: ["speaker", "portable", "waterproof", "outdoor", "bluetooth", "music"],
    image: "/images/products/portable-speaker.jpg",
    inStock: true,
  },
  {
    id: "4",
    name: "Tactile Pro 75 Keyboard",
    brand: "Keystone",
    category: "Peripherals",
    price: 279,
    rating: 4.9,
    reviewCount: 892,
    description:
      "Premium 75% mechanical keyboard with hot-swappable switches, per-key RGB, aluminum frame, and wireless tri-mode connectivity.",
    features: [
      "Hot-Swappable Switches",
      "Per-Key RGB",
      "Aluminum Frame",
      "Tri-Mode Wireless",
      "Gasket Mount",
    ],
    tags: ["keyboard", "mechanical", "wireless", "gaming", "productivity", "typing"],
    image: "/images/products/mechanical-keyboard.jpg",
    inStock: true,
  },
  {
    id: "5",
    name: "Atlas Commuter Pack",
    brand: "Traverse",
    category: "Bags",
    price: 189,
    rating: 4.5,
    reviewCount: 1543,
    description:
      "Minimalist tech backpack with dedicated laptop compartment, RFID-blocking pocket, and water-resistant fabric. Designed for the modern commuter.",
    features: [
      "16\" Laptop Compartment",
      "RFID-Blocking Pocket",
      "Water-Resistant",
      "Hidden Zip Pockets",
      "Ergonomic Straps",
    ],
    tags: ["backpack", "laptop", "commute", "travel", "work", "minimalist"],
    image: "/images/products/backpack.jpg",
    inStock: true,
  },
  {
    id: "6",
    name: "Vision Mark IV Camera",
    brand: "Lumen",
    category: "Photography",
    price: 2499,
    rating: 4.9,
    reviewCount: 674,
    description:
      "Professional mirrorless camera with 61MP full-frame sensor, 8K video, in-body stabilization, and dual card slots. Built for creators who demand excellence.",
    features: [
      "61MP Full-Frame",
      "8K Video Recording",
      "5-Axis IBIS",
      "Dual Card Slots",
      "Weather Sealed",
    ],
    tags: ["camera", "mirrorless", "photography", "video", "professional", "creative"],
    image: "/images/products/camera.jpg",
    inStock: true,
  },
  {
    id: "7",
    name: "Canvas Pro 13 Tablet",
    brand: "Slate",
    category: "Tablets",
    price: 899,
    rating: 4.7,
    reviewCount: 2108,
    description:
      "Ultra-thin creative tablet with 13\" OLED display, stylus support, desktop-class performance, and all-day battery. Your studio, anywhere.",
    features: [
      "13\" OLED Display",
      "Stylus Support",
      "Desktop Performance",
      "12hr Battery",
      "Thunderbolt 4",
    ],
    tags: ["tablet", "creative", "drawing", "portable", "display", "work"],
    image: "/images/products/tablet.jpg",
    inStock: true,
  },
  {
    id: "8",
    name: "Echo Pods Pro",
    brand: "Aura",
    category: "Audio",
    price: 249,
    rating: 4.6,
    reviewCount: 4210,
    description:
      "Premium true wireless earbuds with adaptive noise cancellation, transparency mode, and lossless audio. Engineered for immersive listening.",
    features: [
      "Adaptive ANC",
      "Lossless Audio",
      "Transparency Mode",
      "30hr Total Battery",
      "Wireless Charging",
    ],
    tags: ["earbuds", "wireless", "noise-cancelling", "compact", "music", "commute"],
    image: "/images/products/earbuds.jpg",
    inStock: true,
  },
]

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase()
  const queryTerms = lowerQuery.split(/\s+/).filter(Boolean)

  const scored = products.map((product) => {
    let score = 0
    const searchText = [
      product.name,
      product.brand,
      product.category,
      product.description,
      ...product.features,
      ...product.tags,
    ]
      .join(" ")
      .toLowerCase()

    for (const term of queryTerms) {
      if (product.name.toLowerCase().includes(term)) score += 10
      if (product.category.toLowerCase().includes(term)) score += 8
      if (product.brand.toLowerCase().includes(term)) score += 6
      if (product.tags.some((t) => t.includes(term))) score += 5
      if (product.features.some((f) => f.toLowerCase().includes(term))) score += 4
      if (product.description.toLowerCase().includes(term)) score += 2
      if (searchText.includes(term)) score += 1
    }

    // Price-based matching
    if (lowerQuery.includes("budget") || lowerQuery.includes("affordable")) {
      if (product.price < 250) score += 5
    }
    if (lowerQuery.includes("premium") || lowerQuery.includes("luxury") || lowerQuery.includes("high-end")) {
      if (product.price > 400) score += 5
    }

    return { product, score }
  })

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.product)
}
