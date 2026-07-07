import Link from "next/link"
import { Instagram, Facebook, MapPin, Phone, Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-zk-dark pt-20 pb-10 text-white/70">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div>
            <h3 className="font-heading text-2xl font-bold text-zk-secondary mb-6">ZK Mehendi Art</h3>
            <p className="mb-6 leading-relaxed text-sm">
              Art that speaks through henna. Delivering premium, bespoke mehendi experiences across Bangalore.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-zk-secondary hover:text-zk-dark transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-zk-secondary hover:text-zk-dark transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="/about" className="hover:text-zk-secondary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-zk-secondary transition-colors">Our Services</Link></li>
              <li><Link href="/gallery" className="hover:text-zk-secondary transition-colors">Gallery</Link></li>
              <li><Link href="/pricing" className="hover:text-zk-secondary transition-colors">Pricing & Packages</Link></li>
              <li><Link href="/blog" className="hover:text-zk-secondary transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Services</h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li><Link href="/services/bridal-mehendi" className="hover:text-zk-secondary transition-colors">Bridal Mehendi</Link></li>
              <li><Link href="/services/arabic-mehendi" className="hover:text-zk-secondary transition-colors">Arabic Mehendi</Link></li>
              <li><Link href="/services/baby-shower-mehendi" className="hover:text-zk-secondary transition-colors">Baby Shower</Link></li>
              <li><Link href="/services/engagement-mehendi" className="hover:text-zk-secondary transition-colors">Engagement</Link></li>
              <li><Link href="/services/festival-mehendi" className="hover:text-zk-secondary transition-colors">Festival Mehendi</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-zk-secondary shrink-0 mt-0.5" />
                <span>8th cross 1st main, New Gurappan Palya, Bangalore 560029</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-zk-secondary shrink-0" />
                <a href="tel:+918710867609" className="hover:text-zk-secondary transition-colors">+91 8710867609</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-zk-secondary shrink-0" />
                <a href="mailto:zkmehendiart12@gmail.com" className="hover:text-zk-secondary transition-colors">zkmehendiart12@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} ZK Mehendi Art. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-zk-secondary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-zk-secondary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
