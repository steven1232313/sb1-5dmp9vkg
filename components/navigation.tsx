'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ]

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-r from-black/90 to-gray-900/90 backdrop-blur-sm border-b border-white/10 shadow-lg' 
          : isHomePage 
            ? 'bg-gradient-to-r from-black/80 to-gray-900/80 backdrop-blur-sm' 
            : 'bg-gradient-to-r from-black/90 to-gray-900/90 border-b border-white/10'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-28 md:h-32">
          <Link href="/" className="flex items-center">
            <Image
              src="/share.png"
              alt="Sharetea"
              width={240}
              height={100}
              className="h-20 md:h-24 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors hover:text-primary ${
                  'text-white hover:text-white/80'
                } ${
                  pathname === item.href ? 'font-medium' : ''
                }`}
              >
                {item.label}
              </Link>
            ))}

            <Button 
              className={`${
                'bg-white text-black hover:bg-white/90'
              }`}
              onClick={() => window.location.href = 'https://shiny-kelpie-5edfe1.netlify.app/'}
            >
              Order Online
            </Button>
          </div>

          <button
            className={`md:hidden p-2 rounded-md transition-colors ${
              'text-white bg-white/10 hover:bg-white/20'
            }`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        <div 
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen 
              ? 'max-h-[500px] opacity-100 bg-gradient-to-r from-black/95 to-gray-900/95 backdrop-blur-sm rounded-b-lg shadow-lg' 
              : 'max-h-0 opacity-0'
          }`}
        >
          <div className="py-4 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-4 py-3 rounded-md transition-all duration-200 ${
                  pathname === item.href 
                    ? 'bg-white/20 text-white font-medium' 
                    : 'hover:bg-white/10 text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            <div className="pt-2 px-4">
              <Button 
                className="w-full justify-center text-base font-medium bg-white text-black hover:bg-white/90" 
                size="lg"
                onClick={() => window.location.href = 'https://shiny-kelpie-5edfe1.netlify.app/'}
              >
                Order Online
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}