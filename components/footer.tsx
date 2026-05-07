import Link from "next/link"
import { Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="mb-6">
              <span className="text-3xl font-semibold tracking-wide">
                Govindam
              </span>
              <p className="text-xs tracking-[0.3em] uppercase text-gold-light mt-1">
                Sarees
              </p>
            </div>
            <p className="text-background/70 leading-relaxed">
              Elegance in every thread. Discover the finest handcrafted sarees 
              that celebrate India&apos;s rich textile heritage.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gold-light">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "Shop", "About", "Contact"].map((link) => (
                <li key={link}>
                  <Link
                    href={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                    className="text-background/70 hover:text-gold-light transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gold-light">Collections</h3>
            <ul className="space-y-3">
              {["Silk Sarees", "Bridal Collection", "Heritage Weaves", "Designer Sarees"].map((category) => (
                <li key={category}>
                  <Link
                    href="/shop"
                    className="text-background/70 hover:text-gold-light transition-colors"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6 text-gold-light">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-light flex-shrink-0 mt-0.5" />
                <span className="text-background/70">
                  Shop No-7, Khari Bazar Rd, Dayan Nagar,<br />
                  Gangapur, Rajasthan 322201
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-light flex-shrink-0" />
                <span className="text-background/70">+91 9414334600</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-light flex-shrink-0" />
                <span className="text-background/70">pramodbhandari1@gmail.com</span>
              </li>
            </ul>

            {/* Social Links */}
           
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="text-background/50 text-sm">
            &copy; {new Date().getFullYear()} Govindam Sarees. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
