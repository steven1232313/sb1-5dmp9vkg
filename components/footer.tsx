import Link from 'next/link'
import Image from 'next/image'
import { Facebook, Instagram } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-card text-card-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <Image
              src="/sharetealogo.png"
              alt="Sharetea"
              width={150}
              height={60}
              className="mb-4"
            />
            <p className="text-muted-foreground">
              Experience premium bubble tea and fresh drinks with quality ingredients in Surrey, BC.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="https://shiny-kelpie-5edfe1.netlify.app/" className="hover:text-primary transition-colors">Menu</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Location</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>13402 104 Ave #101</li>
              <li>Surrey, BC V3T 1V6</li>
              <li>(604) 498-6922</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Hours</h3>
            <ul className="space-y-2 text-muted-foreground text-sm">
              <li>Monday - Sunday: 12:00pm - 10:00pm</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-muted-foreground">
              © {new Date().getFullYear()} Sharetea. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              <a 
                href="https://www.facebook.com/ShareteaSurreyCentral/" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Visit our Facebook page"
              >
                <Facebook className="h-6 w-6" />
              </a>
              <a 
                href="https://www.instagram.com/shareteasurreycentral/?hl=en" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Visit our Instagram page"
              >
                <Instagram className="h-6 w-6" />
              </a>
              <div className="flex items-center gap-3">
                <span className="text-muted-foreground text-lg font-medium">Powered by</span>
                <a 
                  href="https://menuro.io" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity"
                >
                  <Image
                    src="/menurologo.png"
                    alt="Menuro"
                    width={180}
                    height={54}
                    className="h-[54px] w-auto"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}