'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Link as ScrollLink } from 'react-scroll'
import { ShoppingCart, Menu, X, Sparkles, Leaf } from 'lucide-react'
import { Button } from '@/components/shared/Button'
import { useCartStore } from '@/store/cartStore'

const navLinks = [
  { name: 'Home', href: '/products', scroll: true },
  { name: 'Ingredients', href: '/products#ingredients', scroll: true },
  { name: 'Products', href: '/products' },
  { name: 'Science', href: '/products#science', scroll: true },
  { name: 'Reviews', href: '/products#reviews', scroll: true },
]

export function Navbar() {
  const cartCount = useCartStore((state) => state.getTotalItems())
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const backgroundClass = isScrolled
    ? 'bg-nutriva-warm-white shadow-sm'
    : 'bg-transparent'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${backgroundClass}`}>
      <div className="flex items-center justify-between px-6 sm:px-8 lg:px-12 h-16">
        <Link href="/" className="flex items-center gap-2 font-heading text-xl font-light tracking-tightest uppercase text-nutriva-forest-deep no-underline">
          <div className="w-8 h-8 rounded-full bg-nutriva-emerald flex items-center justify-center">
            <Leaf size={14} className="text-white" />
          </div>
          <span>NUTRIVA</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
          {navLinks.map((link) => (
            <span key={link.name}>
              {link.scroll ? (
                <ScrollLink
                  to={link.href.slice(1)}
                  spy={true}
                  smooth={true}
                  className="text-nutriva-charcoal hover:text-nutriva-emerald transition-colors cursor-pointer"
                >
                  {link.name}
                </ScrollLink>
              ) : (
                <Link href={link.href} className="text-nutriva-charcoal hover:text-nutriva-emerald transition-colors">
                  {link.name}
                </Link>
              )}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" className="text-nutriva-charcoal hover:bg-nutriva-mint-soft text-sm px-4 py-2">
            <Sparkles size={14} className="mr-1" />
            Discover More
          </Button>
          <div
            className="relative flex items-center gap-2 px-5 py-2 rounded-full border border-nutriva-mint-soft bg-white/70 hover:bg-nutriva-botanical-light transition-colors"
          >
            <ShoppingCart size={18} className="text-nutriva-forest-deep" />
            <span className="text-sm font-medium text-nutriva-charcoal">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-nutriva-forest-deep text-white text-xs flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </div>
        </div>

        <button
          className="md:hidden p-2 rounded-lg hover:bg-nutriva-mint-soft text-nutriva-forest-deep"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </nav>
  )
}