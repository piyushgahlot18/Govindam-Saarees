"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Star, Heart } from "lucide-react"
import { Product } from "@/lib/products"

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <Link href={`/shop/${product.id}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-muted rounded-lg mb-4">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Sale Badge */}
          {product.originalPrice && (
            <div className="absolute top-4 left-4 bg-gold text-foreground px-3 py-1 text-xs font-medium tracking-wide">
              SALE
            </div>
          )}

          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault()
              // Add wishlist functionality
            }}
            className="absolute top-4 right-4 w-10 h-10 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-gold hover:text-foreground"
          >
            <Heart className="w-5 h-5" />
          </motion.button>

          {/* Quick View Overlay */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileHover={{ opacity: 1, y: 0 }}
              className="text-background bg-foreground/80 backdrop-blur-sm px-6 py-2 text-sm tracking-wide opacity-0 group-hover:opacity-100 transition-all duration-300"
            >
              View Details
            </motion.span>
          </div>
        </div>

        <div className="space-y-2">
          {/* Category */}
          <span className="text-xs text-gold tracking-wide uppercase">
            {product.category}
          </span>

          {/* Rating */}
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? "fill-gold text-gold"
                    : "fill-muted text-muted"
                }`}
              />
            ))}
            <span className="text-sm text-muted-foreground ml-2">
              ({product.reviews})
            </span>
          </div>

          {/* Name */}
          <h3 className="font-medium text-foreground group-hover:text-gold transition-colors line-clamp-2">
            {product.name}
          </h3>

          {/* Price */}
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold text-foreground">
              ₹{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>

          {/* Stock Status */}
          {product.inStock ? (
            <span className="text-xs text-green-600">In Stock</span>
          ) : (
            <span className="text-xs text-red-500">Out of Stock</span>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
