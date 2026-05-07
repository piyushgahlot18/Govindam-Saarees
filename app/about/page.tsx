"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Award, Users, Heart, Sparkles } from "lucide-react"

const stats = [
  { value: "25+", label: "Years of Heritage" },
  { value: "10,000+", label: "Happy Customers" },
  { value: "500+", label: "Unique Designs" },
  { value: "50+", label: "Master Artisans" },
]

const values = [
  {
    icon: Award,
    title: "Quality Craftsmanship",
    description: "Every saree is handcrafted by skilled artisans with decades of experience, ensuring exceptional quality in every thread.",
  },
  {
    icon: Users,
    title: "Customer First",
    description: "We believe in building lasting relationships with our customers through personalized service and genuine care.",
  },
  {
    icon: Heart,
    title: "Passion for Tradition",
    description: "Our deep love for Indian textile heritage drives us to preserve and promote traditional weaving techniques.",
  },
  {
    icon: Sparkles,
    title: "Sustainable Practices",
    description: "We are committed to ethical sourcing and sustainable practices that support artisan communities.",
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              Our Story
            </span>
            <h1 className="text-4xl md:text-6xl font-semibold text-foreground mt-4 mb-6">
              About Govindam Sarees
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              A legacy of elegance, woven with passion and preserved through generations. 
              Discover the story behind India&apos;s most cherished saree collection.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Owner Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Owner Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto">
                {/* Decorative Border */}
                <div className="absolute inset-0 border-2 border-gold rounded-full transform -rotate-6" />
                <div className="absolute inset-0 border-2 border-gold-light rounded-full transform rotate-6" />
                
                {/* Image Container */}
                <div className="absolute inset-4 rounded-full overflow-hidden bg-muted">
                  <Image
                    src="/govindjiimg.png"
                    alt="Rajesh Govindam - Founder"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>

            {/* Owner Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="text-gold text-sm tracking-[0.2em] uppercase">
                The Founder
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground mt-4 mb-2">
                Pramod Bhandari
              </h2>
              <p className="text-muted-foreground text-lg mb-6">
                Master Weaver & Curator
              </p>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Born into a family of weavers in the ancient city of Jaipur, 
                  Pramod Bhandari inherited not just skills but a profound love for 
                  the art of saree making. His journey began at the age of twelve, 
                  learning the intricate craft at his grandfather&apos;s loom.
                </p>
                <p>
                  After three decades of perfecting his craft and traveling across 
                  India to study various weaving traditions, Pramod founded Govindam 
                  Sarees with a mission to bring the finest handcrafted sarees to 
                  women who appreciate true artistry.
                </p>
                <p>
                  Today, he leads a team of master artisans who share his vision 
                  of preserving India&apos;s textile heritage while creating timeless 
                  pieces that celebrate the modern Indian woman.
                </p>
              </div>

              {/* Quote */}
              <blockquote className="mt-8 pl-6 border-l-4 border-gold">
                <p className="text-foreground italic text-lg">
                  &quot;Every saree we create carries the soul of its maker. It&apos;s not 
                  just fabric; it&apos;s a piece of art that tells a story of tradition, 
                  dedication, and love.&quot;
                </p>
                <cite className="text-gold text-sm mt-2 block">
                  — Pramod Bhandari
                </cite>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-foreground">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <span className="text-4xl md:text-5xl font-semibold text-gold-light">
                  {stat.value}
                </span>
                <p className="text-background/70 mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-gold text-sm tracking-[0.3em] uppercase">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-5xl font-semibold text-foreground mt-4">
              Our Values
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center p-8 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
              >
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-gold text-sm tracking-[0.3em] uppercase">
                Our Journey
              </span>
              <h2 className="text-3xl md:text-4xl font-semibold text-foreground mt-4 mb-6">
                From Loom to Legacy
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  What started as a small family workshop in the lanes of Jaipur 
                  has grown into a beloved destination for saree connoisseurs across 
                  the globe. Our journey has been one of passion, perseverance, and 
                  an unwavering commitment to quality.
                </p>
                <p>
                  We work directly with artisan communities across India, ensuring 
                  fair wages and sustainable practices while bringing you the most 
                  authentic and exquisite sarees. Each piece in our collection 
                  represents hours of meticulous craftsmanship and generations of 
                  inherited skill.
                </p>
                <p>
                  From Banarasi brocades to Kanjivaram silks, from Chanderi weaves 
                  to Paithani traditions, we curate the finest examples of India&apos;s 
                  diverse textile heritage, making them accessible to women who 
                  appreciate true artistry.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="space-y-4">
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80"
                    alt="Artisan at work"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=400&q=80"
                    alt="Saree details"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-square rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1727430228383-aa1fb59db8bf?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Weaving process"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
                  <Image
                    src="https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=400&q=80"
                    alt="Finished saree"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
