import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { FeaturedSection } from "@/components/featured-section"
import { CategoriesSection } from "@/components/categories-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedSection />
      <CategoriesSection />
      <Footer />
    </main>
  )
}
