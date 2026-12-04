'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Search, ShoppingCart, User, Menu, X, Settings } from 'lucide-react'
import { useCartStore } from '@/store/cartStore'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const totalItems = useCartStore((state) => state.getTotalItems())

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'PlayStation', href: '/products?platform=playstation&category=Consoles' },
    { label: 'Xbox', href: '/products?platform=xbox&category=Consoles' },
    { label: 'Nintendo', href: '/products?platform=nintendo&category=Consoles' },
    { label: 'Accessories', href: '/products?category=Games,Accessories' },
    { label: 'Consoles', href: '/products?category=Consoles' },
    { label: 'Collectibles', href: '/products?category=Collectibles' },
    { label: 'Deals', href: '/products?discount=true' },
  ]

  return (
    <nav className="glass-nav fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 font-bold text-2xl gradient-primary-text">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-accent-primary to-accent-secondary flex items-center justify-center">
              <span className="text-white font-bold">G</span>
            </div>
            <span className="hidden sm:inline">GameVault</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            <button className="hidden sm:flex p-2 rounded-lg hover:bg-white/10 transition-colors">
              <Search className="w-5 h-5" />
            </button>

            <Link
              href="/admin"
              className="hidden sm:flex p-2 rounded-lg hover:bg-white/10 transition-colors"
              title="Admin Dashboard"
            >
              <Settings className="w-5 h-5" />
            </Link>

            <Link
              href="/account"
              className="hidden sm:flex p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <User className="w-5 h-5" />
            </Link>

            <Link
              href="/cart"
              className="relative p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-5 h-5 bg-accent-primary rounded-full text-xs font-bold flex items-center justify-center text-background-primary">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden pb-4 space-y-1 glass-effect-sm border-t border-white/10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-3 py-2 rounded-lg text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-white/10 transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 border-t border-white/10 flex flex-col space-y-2">
              <button className="p-2 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center space-x-2">
                <Search className="w-4 h-4" />
                <span className="text-sm">Search</span>
              </button>
              <Link
                href="/admin"
                className="p-2 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center space-x-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <Settings className="w-4 h-4" />
                <span className="text-sm">Admin</span>
              </Link>
              <Link
                href="/account"
                className="p-2 rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center space-x-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <User className="w-4 h-4" />
                <span className="text-sm">Account</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
