import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { OrderButton } from '@/components/order-button'
import { notFound } from 'next/navigation'
import { dishes } from '@/app/data/dishes'
import type { Metadata } from 'next'

type Props = {
  params: {
    id: string
  }
}

export function generateStaticParams() {
  return Object.keys(dishes).map((id) => ({
    id,
  }))
}

export function generateMetadata({ params }: Props): Metadata {
  const dish = dishes[params.id]
  
  if (!dish) {
    return {
      title: 'Item Not Found',
      description: 'The requested item could not be found.'
    }
  }

  return {
    title: `${dish.name} | Fresh ${dish.category} at Sharetea`,
    description: `${dish.longDescription.split('\n')[0]} Available at our Surrey, BC location for ${dish.price}.`,
    keywords: [
      dish.name.toLowerCase(),
      dish.category.toLowerCase(),
      'sharetea',
      'Surrey bubble tea',
      ...dish.ingredients.map(i => i.toLowerCase())
    ],
    openGraph: {
      title: `${dish.name} | Sharetea`,
      description: dish.description,
      images: [
        {
          url: dish.image,
          width: 1200,
          height: 630,
          alt: `${dish.name} - ${dish.description}`
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title: dish.name,
      description: dish.description,
      images: [dish.image]
    }
  }
}

export default function DishPage({ params }: Props) {
  const dish = dishes[params.id]

  if (!dish) {
    notFound()
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MenuItem',
    name: dish.name,
    description: dish.description,
    image: dish.image,
    offers: {
      '@type': 'Offer',
      price: dish.price.replace('$', ''),
      priceCurrency: 'CAD',
      availability: 'https://schema.org/InStock'
    },
    menuAddOn: dish.pairings.map(pairing => ({
      '@type': 'MenuAddOn',
      name: pairing
    })),
    hasMenuSection: {
      '@type': 'MenuSection',
      name: dish.category
    },
    nutrition: {
      '@type': 'NutritionInformation',
      ingredients: dish.ingredients.join(', ')
    }
  };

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
              src={dish.image}
              alt={`${dish.name} - ${dish.description}`}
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
                <p className="text-white/80 text-lg mb-4">{dish.category}</p>
                <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                  {dish.name}
                </h1>
                <p className="text-xl text-white/90 mb-8 max-w-2xl">
                  {dish.description}
                </p>
                <p className="text-2xl text-white font-semibold mb-8">{dish.price}</p>
              </header>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <article>
                <h2 className="text-3xl font-bold mb-6">About this Drink</h2>
                <div className="prose prose-lg max-w-none">
                  {dish.longDescription.split('\n\n').map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>

              <aside className="space-y-8">
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Ingredients</h3>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      {dish.ingredients.map((ingredient, index) => (
                        <li key={index}>{ingredient}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Perfect Pairings</h3>
                    <ul className="list-disc pl-5 space-y-2 text-muted-foreground">
                      {dish.pairings.map((pairing, index) => (
                        <li key={index}>{pairing}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-20 bg-muted/30" aria-labelledby="order-cta">
          <div className="container mx-auto px-4 text-center">
            <h2 id="order-cta" className="text-3xl font-bold mb-6">Order This Drink Today</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Visit us for a fresh bubble tea experience or order online for pickup and delivery from our Surrey, BC location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <OrderButton />
              <Button size="lg" variant="outline" asChild>
                <Link href="/contact" aria-label="Contact Sharetea">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}