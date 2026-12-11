'use client'

import { Link as ScrollLink } from 'react-scroll'
import Link from 'next/link'
import { Leaf, Facebook, Instagram, Twitter, Youtube, Mail } from 'lucide-react'

const footerLinks = {
  shop: [
    { name: 'All Products', href: '/products' },
    { name: 'Daily Greens', href: '/products/daily-greens' },
    { name: 'Omega Balance', href: '/products/omega-balance' },
    { name: 'Adaptogen Complex', href: '/products/adaptogen-complex' },
    { name: 'Best Sellers', href: '/products?sort=best-selling' },
  ],
  learn: [
    { name: 'Ingredients', href: '#ingredients' },
    { name: 'Science', href: '#science' },
    { name: 'Our Story', href: '#about' },
    { name: 'Blog', href: '/blog' },
    { name: 'FAQ', href: '/faq' },
  ],
  support: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'Shipping & Returns', href: '/shipping-returns' },
    { name: 'Order Tracking', href: '/track' },
    { name: 'Wholesale', href: '/wholesale' },
    { name: 'Affiliates', href: '/affiliates' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Accessibility', href: '/accessibility' },
  ],
}

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/nutriva_wellness" },
  { icon: Facebook, href: "https://www.facebook.com/nutriva_wellness" },
  { icon: Twitter, href: "https://twitter.com/nutriva_wellness" },
  { icon: Youtube, href: "https://www.youtube.com/nutriva_wellness" },
  { icon: Mail, href: "mailto:info@nutriva.com" },
]

export function Footer() {
  return (
    <footer className="bg-white border-t border-nutriva-mint-soft">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10 lg:gap-12">
          <div className="col-span-2 lg:col-span-2 space-y-6">
            <ScrollLink to="home" spy={true} smooth={true} className="flex items-center gap-2 font-heading text-xl font-light tracking-tightest uppercase text-nutriva-forest-deep no-underline">
              <div className="w-8 h-8 rounded-full bg-nutriva-emerald flex items-center justify-center">
                <Leaf size={14} className="text-white" />
              </div>
              <span>NUTRIVA</span>
            </ScrollLink>
            <p className="text-nutriva-muted-gray text-sm leading-relaxed max-w-xs">
              Premium daily wellness supplements. Science-backed formulations. Natural ingredients. Minimalist luxury for everyday health.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  className="w-9 h-9 rounded-full border border-nutriva-mint-soft text-nutriva-sage hover:bg-nutriva-forest-deep hover:border-nutriva-forest-deep hover:text-white transition-all flex items-center justify-center"
                >
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-heading text-sm font-medium tracking-widest uppercase text-nutriva-charcoal mb-4">
              Shop
            </h5>
            <nav className="space-y-3">
              {footerLinks.shop.map((link) => (
                <Link key={link.name} href={link.href} className="block text-sm text-nutriva-muted-gray hover:text-nutriva-emerald transition-colors">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h5 className="font-heading text-sm font-medium tracking-widest uppercase text-nutriva-charcoal mb-4">
              Learn
            </h5>
            <nav className="space-y-3">
              {footerLinks.learn.map((link) => (
                link.href.startsWith('#') ? (
                  <ScrollLink key={link.name} to={link.href.slice(1)} spy={true} smooth={true} className="block text-sm text-nutriva-muted-gray hover:text-nutriva-emerald transition-colors">
                    {link.name}
                  </ScrollLink>
                ) : (
                  <Link key={link.name} href={link.href} className="block text-sm text-nutriva-muted-gray hover:text-nutriva-emerald transition-colors">
                    {link.name}
                  </Link>
                )
              ))}
            </nav>
          </div>

          <div>
            <h5 className="font-heading text-sm font-medium tracking-widest uppercase text-nutriva-charcoal mb-4">
              Support
            </h5>
            <nav className="space-y-3">
              {footerLinks.support.map((link) => (
                <Link key={link.name} href={link.href} className="block text-sm text-nutriva-muted-gray hover:text-nutriva-emerald transition-colors">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h5 className="font-heading text-sm font-medium tracking-widest uppercase text-nutriva-charcoal mb-4">
              Legal
            </h5>
            <nav className="space-y-3">
              {footerLinks.legal.map((link) => (
                <Link key={link.name} href={link.href} className="block text-sm text-nutriva-muted-gray hover:text-nutriva-emerald transition-colors">
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-nutriva-mint-soft">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[11px] text-nutriva-sage uppercase tracking-wider">
              © {new Date().getFullYear()} NUTRIVA. All rights reserved.
            </p>
            <p className="text-[11px] text-nutriva-muted-gray">
              These statements have not been evaluated by the FDA. Products are not intended to diagnose, treat, cure, or prevent any disease.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}