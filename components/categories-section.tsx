"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

const categories = [
  {
    name: "Silk Sarees",
    description: "Timeless elegance",
    image: "https://images.unsplash.com/photo-1769275061088-85697a30ee50?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    href: "/shop?category=Silk"
  },
  {
    name: "Bridal Collection",
    description: "For your special day",
    image: "https://plus.unsplash.com/premium_photo-1669977749936-1343d0b0b4d9?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    href: "/shop?category=Bridal"
  },
  {
    name: "Heritage Weaves",
    description: "Traditional artistry",
    image: "https://images.unsplash.com/photo-1641699862936-be9f49b1c38d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    href: "/shop?category=Heritage"
  }
]

export function CategoriesSection() {
  return (
    <section className="py-24 bg-muted/50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm tracking-[0.3em] uppercase">
            Browse By
          </span>
          <h2 className="text-3xl md:text-5xl font-semibold text-foreground mt-4">
            Collections
          </h2>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link href={category.href} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-lg">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <motion.div
                      initial={{ y: 20 }}
                      whileHover={{ y: 0 }}
                    >
                      <p className="text-gold-light text-sm tracking-wide mb-2">
                        {category.description}
                      </p>
                      <h3 className="text-2xl md:text-3xl font-semibold text-background">
                        {category.name}
                      </h3>
                      <div className="mt-4 flex items-center gap-2 text-background/80 group-hover:text-gold-light transition-colors">
                        <span className="text-sm tracking-wide">Shop Now</span>
                        <svg
                          className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
