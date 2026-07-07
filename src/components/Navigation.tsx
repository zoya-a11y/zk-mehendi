"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Leaf, Phone } from "lucide-react"
import Link from "next/link"
import { Button } from "./ui/button"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "Pricing", href: "/pricing" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "solid-nav py-3" : "glass-nav py-5"
        }`}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-zk-secondary flex items-center justify-center text-zk-primary transition-transform group-hover:rotate-12">
              <Leaf size={20} />
            </div>
            <div>
              <h1 className="font-heading text-xl font-bold text-zk-primary leading-none">ZK Mehendi</h1>
              <p className="text-[10px] uppercase tracking-widest text-zk-secondary font-semibold mt-1">Premium • Elegant</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    href={link.href}
                    className="text-sm font-medium hover:text-zk-secondary transition-colors"
                    data-testid={`nav-link-${link.name.toLowerCase()}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-4">
              <Link href="/book">
                <Button variant="luxury" className="rounded-full" data-testid="nav-book-btn">Book Appointment</Button>
              </Link>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden text-zk-primary"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open mobile menu"
            data-testid="mobile-menu-toggle"
          >
            <Menu size={28} aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div 
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-white z-50 shadow-2xl flex flex-col"
            >
              <div className="p-6 flex justify-between items-center border-b">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-zk-secondary flex items-center justify-center text-zk-primary">
                    <Leaf size={16} />
                  </div>
                  <h1 className="font-heading text-lg font-bold text-zk-primary">ZK Mehendi</h1>
                </div>
                <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close mobile menu" data-testid="mobile-menu-close">
                  <X size={24} className="text-zk-text" aria-hidden="true" />
                </button>
              </div>
              <div className="p-6 flex flex-col gap-6 flex-1 overflow-y-auto">
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.name}
                      href={link.href}
                      className="text-lg font-medium hover:text-zk-secondary border-b pb-2"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
              </div>
              <div className="p-6 border-t bg-zk-section flex flex-col gap-3">
                <Link href="/book" className="w-full">
                  <Button variant="luxury" className="w-full rounded-full">Book Appointment</Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
