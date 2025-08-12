import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { OrderButton } from '@/components/order-button'

const featuredDishes = [
  {
    id: 'classic-black-milk-tea',
    image: "/classicblack.jpg",
    name: "Classic Black Milk Tea",
    description: "Rich black tea perfectly blended with creamy milk and sweetened to perfection"
  },
  {
    id: 'matcha-fresh-milk',
    image: "/matchafresh.png",
    name: "Matcha with Fresh Milk",
    description: "Premium Japanese matcha powder blended with fresh milk for a smooth, earthy flavor"
  },
  {
    id: 'lime-mojito',
    image: "/lime.jpg",
    name: "Lime Mojito",
    description: "Refreshing lime drink with fresh mint leaves and a splash of sparkling water"
  }
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Sharetea - Premium Bubble Tea & Fresh Drinks',
  description: 'Experience premium bubble tea and fresh drinks with quality ingredients at Sharetea in Surrey, BC',
  url: 'https://sharetea.ca',
  mainEntity: {
    '@type': 'FoodEstablishment',
    name: 'Sharetea',
    hasMenu: {
      '@type': 'Menu',
      hasMenuSection: [
        {
          '@type': 'MenuSection',
          name: 'Milk Tea',
          hasMenuItem: {
            '@type': 'MenuItem',
            name: 'Classic Black Milk Tea',
            description: 'Rich black tea perfectly blended with creamy milk and sweetened to perfection',
            offers: {
              '@type': 'Offer',
              price: '5.99',
              priceCurrency: 'CAD'
            }
          }
        },
        {
          '@type': 'MenuSection',
          name: 'Specialty Drinks',
          hasMenuItem: {
            '@type': 'MenuItem',
            name: 'Matcha with Fresh Milk',
            description: 'Premium Japanese matcha powder blended with fresh milk for a smooth, earthy flavor',
            offers: {
              '@type': 'Offer',
              price: '6.99',
              priceCurrency: 'CAD'
            }
          }
        }
      ]
    }
  }
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      {/* Hero Section */}
      <section className="relative h-screen">
        <div className="absolute inset-0">
          <Image
            src="/shareteahero.jpg"
            alt="Sharetea - Premium bubble tea and fresh drinks in Surrey, BC"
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
                Premium Bubble Tea & Fresh Drinks
              </h1>
              <p className="text-xl text-white/90 mb-8 max-w-2xl">
                Experience the finest bubble tea and fresh drinks made with premium ingredients, authentic flavors, and crafted with care at our Surrey location.
              </p>
            </header>
            <div className="flex flex-col sm:flex-row gap-4">
              <OrderButton 
                variant="secondary" 
                className="bg-white text-black hover:bg-white/90"
              />
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/10 text-white hover:bg-white/20"
                asChild
              >
                <Link href="https://shiny-kelpie-5edfe1.netlify.app/" aria-label="View our full menu">
                  View Menu
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-20 bg-muted/30" aria-labelledby="featured-items">
        <div className="container mx-auto px-4">
          <h2 id="featured-items" className="text-3xl font-bold text-center mb-12">Featured Specialties</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDishes.map((dish, index) => (
              <article key={dish.id}>
                <Card className="overflow-hidden h-full transition-transform hover:scale-[1.02] duration-300">
                  <CardContent className="p-0">
                    <div className="relative aspect-square">
                      <Image
                        src={dish.image}
                        alt={`${dish.name} - ${dish.description}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        loading={index === 0 ? "eager" : "lazy"}
                        quality={85}
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold mb-2">{dish.name}</h3>
                      <p className="text-muted-foreground mb-4">{dish.description}</p>
                      <OrderButton 
                        variant="secondary" 
                        className="w-full"
                        dishName={dish.name}
                      >
                        Order This Drink
                      </OrderButton>
                    </div>
                  </CardContent>
                </Card>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20" aria-labelledby="our-story">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 id="our-story" className="text-3xl font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-6">
                At Sharetea, we're passionate about bringing you the finest bubble tea and fresh drinks experience. 
                Located in Surrey, BC, we use premium ingredients and authentic recipes to create 
                refreshing beverages that delight your taste buds.
              </p>
              <p className="text-muted-foreground mb-6">
                From our classic milk teas made with premium tea leaves to our refreshing fruit drinks 
                and specialty ice blends, every beverage is prepared with care and attention to detail.
              </p>
              <div className="flex gap-4">
                <Button variant="secondary" asChild>
                  <Link href="/about" aria-label="Learn more about Sharetea">Learn More</Link>
                </Button>
                <OrderButton variant="secondary" />
              </div>
            </div>
            <div className="relative aspect-[4/3]">
              <Image
                src="/shareteaourstory.jpg"
                alt="Sharetea interior showing modern bubble tea shop atmosphere"
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 768px) 100vw, 50vw"
                loading="lazy"
                quality={85}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary text-primary-foreground" aria-labelledby="cta-heading">
        <div className="container mx-auto px-4 text-center">
          <h2 id="cta-heading" className="text-3xl font-bold mb-6">Craving Premium Bubble Tea?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Order online for pickup or delivery, or visit us in Surrey for fresh and premium bubble tea experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <OrderButton 
              size="lg" 
              variant="secondary"
              className="bg-white text-black hover:bg-white/90"
            />
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-black hover:bg-white/90"
              asChild
            >
              <Link href="/contact" aria-label="Contact Sharetea">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}