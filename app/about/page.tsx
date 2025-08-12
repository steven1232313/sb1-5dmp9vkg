import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'

export const metadata = {
  title: 'About Us | Premium Bubble Tea Story',
  description: 'Learn about Sharetea\'s story, our passion for premium bubble tea, and our commitment to quality ingredients and authentic flavors in Surrey, BC.',
  keywords: ['about sharetea', 'bubble tea story', 'premium tea drinks Surrey', 'quality ingredients', 'tea shop BC'],
  openGraph: {
    title: 'About Sharetea | Our Story & Passion',
    description: 'Discover our passion for premium bubble tea and quality ingredients in Surrey, BC.',
    images: [
      {
        url: '/shareteaourstory.jpg',
        width: 1200,
        height: 630,
        alt: 'About Sharetea'
      }
    ]
  }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  mainEntity: {
    '@type': 'FoodEstablishment',
    name: 'Sharetea',
    description: 'Premium bubble tea shop in Surrey, BC specializing in milk teas, fresh drinks, and specialty beverages',
    foundingDate: '2020',
    founder: {
      '@type': 'Organization',
      name: 'Sharetea Team'
    },
    knowsAbout: [
      'Bubble Tea',
      'Milk Tea Preparation',
      'Fresh Fruit Drinks',
      'Premium Tea Leaves',
      'Tapioca Pearls',
      'Ice Blended Drinks'
    ]
  }
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen pt-20">
        {/* Hero Section */}
        <section className="relative h-[60vh]">
          <div className="absolute inset-0">
            <Image
              src="/shareteaourstory.jpg"
              alt="Sharetea story - Our passion for premium bubble tea"
              fill
              className="object-cover"
              priority
              sizes="100vw"
              quality={85}
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-4">
              <header>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  Our Story
                </h1>
                <p className="text-xl text-white/90 mb-8 max-w-2xl">
                  A passion for premium bubble tea and quality ingredients in Surrey, British Columbia.
                </p>
              </header>
            </div>
          </div>
        </section>

        {/* Content Sections */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
              <article>
                <h2 className="text-3xl font-bold mb-6">Our Philosophy</h2>
                <p className="text-muted-foreground mb-4">
                  At Sharetea, we believe in creating the perfect bubble tea experience through premium ingredients 
                  and authentic preparation methods. Located in Surrey, BC, we've built our reputation on using 
                  the finest tea leaves, fresh milk, and quality toppings to craft beverages that exceed expectations.
                </p>
                <p className="text-muted-foreground">
                  Every drink we serve is made with carefully selected tea leaves, fresh ingredients, and attention 
                  to detail that defines true bubble tea craftsmanship. From our classic milk teas to innovative 
                  fruit blends, each beverage is prepared with care and precision.
                </p>
              </article>
              <div className="relative aspect-[4/3]">
                <Image
                  src="/shareteahero.jpg"
                  alt="Sharetea shop exterior showing our Surrey location"
                  fill
                  className="object-cover rounded-lg"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                  quality={85}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Premium Ingredients</h3>
                  <p className="text-muted-foreground">
                    We use only the finest tea leaves, fresh milk, and quality toppings, ensuring 
                    every drink maintains its authentic flavor and premium quality.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Crafted with Care</h3>
                  <p className="text-muted-foreground">
                    From perfectly brewed tea to carefully prepared toppings, we craft each 
                    beverage with attention to detail and passion for quality.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Community Focus</h3>
                  <p className="text-muted-foreground">
                    We're proud to serve the Surrey community, bringing people together 
                    over premium bubble tea in a modern and welcoming atmosphere.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}