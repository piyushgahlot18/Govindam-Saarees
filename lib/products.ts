export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  description: string
  category: string
  images: string[]
  inStock: boolean
  features: string[]
}

export const products: Product[] = [
  {
    id: "1",
    name: "Royal Banarasi Silk Saree",
    price: 15999,
    originalPrice: 19999,
    rating: 4.8,
    reviews: 124,
    description: "Exquisite Banarasi silk saree with intricate gold zari work. This handcrafted masterpiece features traditional motifs that showcase the rich heritage of Indian craftsmanship. Perfect for weddings and special occasions.",
    category: "Silk",
    images: [
      "https://images.unsplash.com/photo-1727430228383-aa1fb59db8bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1742287721821-ddf522b3f37b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    ],
    inStock: true,
    features: ["Pure Silk", "Hand Woven", "Gold Zari", "6.3 meters length"]
  },
  {
    id: "2",
    name: "Kanjivaram Bridal Saree",
    price: 25999,
    originalPrice: 32000,
    rating: 4.9,
    reviews: 89,
    description: "Magnificent Kanjivaram silk saree with temple border design. Crafted by master weavers from Tamil Nadu, this saree represents the pinnacle of South Indian weaving traditions.",
    category: "Bridal",
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    ],
    inStock: true,
    features: ["Pure Mulberry Silk", "Temple Border", "Real Gold Zari", "Handloom"]
  },
  {
    id: "3",
    name: "Chanderi Cotton Silk Saree",
    price: 8999,
    originalPrice: 11999,
    rating: 4.6,
    reviews: 67,
    description: "Lightweight Chanderi saree blending cotton and silk. Known for its sheer texture and elegant sheen, perfect for both casual and semi-formal occasions.",
    category: "Cotton Silk",
    images: [
      "https://images.unsplash.com/photo-1679006831648-7c9ea12e5807?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80"
    ],
    inStock: true,
    features: ["Cotton Silk Blend", "Lightweight", "Zari Border", "Easy Drape"]
  },
  {
    id: "4",
    name: "Patola Double Ikat Saree",
    price: 45999,
    originalPrice: 55000,
    rating: 5.0,
    reviews: 34,
    description: "Rare Patola saree featuring double ikat technique from Gujarat. Each saree takes months to create, with both warp and weft threads dyed before weaving.",
    category: "Heritage",
    images: [
      "https://images.unsplash.com/photo-1641699862936-be9f49b1c38d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=800&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
    ],
    inStock: true,
    features: ["Double Ikat", "Pure Silk", "Natural Dyes", "Collector's Piece"]
  },
  {
    id: "5",
    name: "Tussar Silk Embroidered Saree",
    price: 12999,
    rating: 4.7,
    reviews: 56,
    description: "Natural tussar silk saree with delicate hand embroidery. The golden sheen of tussar silk combined with intricate threadwork creates a sophisticated look.",
    category: "Embroidered",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
      "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=800&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80"
    ],
    inStock: true,
    features: ["Tussar Silk", "Hand Embroidery", "Natural Golden Sheen", "Eco-friendly"]
  },
  {
    id: "6",
    name: "Paithani Silk Saree",
    price: 35999,
    originalPrice: 42000,
    rating: 4.9,
    reviews: 78,
    description: "Traditional Paithani from Maharashtra featuring peacock motifs. This heritage weave is known for its oblique square design on the pallu and vibrant colors.",
    category: "Heritage",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
      "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=800&q=80"
    ],
    inStock: true,
    features: ["Pure Silk", "Peacock Motifs", "Handwoven", "GI Tagged"]
  },

  {
    id: "7",
    name: "Mysore Crepe Silk Saree",
    price: 11999,
    rating: 4.6,
    reviews: 45,
    description: "Elegant Mysore crepe silk saree known for its soft texture and beautiful drape. The subtle sheen adds a touch of luxury to everyday elegance.",
    category: "Silk",
    images: [
      "https://images.unsplash.com/photo-1610030469668-8e9f641aaf27?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      "https://images.unsplash.com/photo-1594040226829-7f251ab46d80?w=800&q=80",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80"
    ],
    inStock: true,
    features: ["Crepe Silk", "Soft Texture", "Easy Maintenance", "All Occasions"]
  }
]

export const categories = [
  "All",
  "Silk",
  "Bridal",
  "Cotton Silk",
  "Heritage",
  "Embroidered",

]

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "All") return products
  return products.filter(p => p.category === category)
}
