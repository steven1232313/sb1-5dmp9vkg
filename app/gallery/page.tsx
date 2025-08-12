import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'

// This type represents an item in our gallery
type Item = {
  id: string
  name: string
  description: string
  image: string
  category: string
}

// Featured items data
const items: Item[] = [
  {
    id: 'classic-black-milk-tea',
    name: 'Classic Black Milk Tea',
    description: 'Rich black tea perfectly blended with creamy milk and sweetened to perfection',
    image: '/classicblack.jpg',
    category: 'Milk Tea'
  },
  {
    id: 'matcha-fresh-milk',
    name: 'Matcha with Fresh Milk',
    description: 'Premium Japanese matcha powder blended with fresh milk for a smooth, earthy flavor',
    image: '/matchafresh.png',
    category: 'Specialty Tea'
  },
  {
    id: 'lime-mojito',
    name: 'Lime Mojito',
    description: 'Refreshing lime drink with fresh mint leaves and a splash of sparkling water',
    image: '/lime.jpg',
    category: 'Fresh Drinks'
  },
  {
    id: 'thai-tea-ice-blend',
    name: 'Thai Tea Ice Blend with Boba',
    description: 'Creamy Thai tea blended with ice and topped with chewy tapioca pearls',
    image: '/thai.png',
    category: 'Ice Blends'
  },
  {
    id: 'wintermelon-lemonade',
    name: 'Wintermelon Lemonade',
    description: 'Light and refreshing wintermelon tea combined with zesty lemon for the perfect balance',
    image: '/winter.png',
    category: 'Fresh Drinks'
  },
  {
    id: 'strawberry-ice-blend',
    name: 'Strawberry Ice Blended with Lychee Jelly and Ice Cream',
    description: 'Creamy strawberry smoothie blended with ice, topped with lychee jelly and vanilla ice cream',
    image: '/strawberry.png',
    category: 'Ice Blends'
  }
]

export const metadata = {
  title: 'Gallery | Premium Bubble Tea & Fresh Drinks',
  description: 'Explore our premium bubble tea and fresh drinks including milk teas, fruit drinks, ice blends, and specialty beverages. Each drink is made with quality ingredients.',
  keywords: ['bubble tea gallery', 'milk tea photos', 'fresh drinks', 'ice blends', 'specialty tea', 'sharetea menu'],
  openGraph: {
    title: 'Our Premium Bubble Tea & Fresh Drinks | Sharetea',
    description: 'Discover our bubble tea masterpieces through this visual journey. Each drink is crafted with quality ingredients and authentic flavors.',
    images: [
      {
        url: '/classicblack.jpg',
        width: 1200,
        height: 630,
        alt: 'Premium Bubble Tea Gallery'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Our Premium Bubble Tea & Fresh Drinks',
    description: 'Discover our bubble tea masterpieces through this visual journey.',
    images: ['/classicblack.jpg']
  }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: 'Sharetea Gallery',
  description: 'Visual gallery showcasing our premium bubble tea and fresh drinks',
  about: {
    '@type': 'FoodEstablishment',
    name: 'Sharetea'
  },
  image: items.map(item => ({
    '@type': 'ImageObject',
    url: item.image,
    name: item.name,
    description: item.description,
    contentUrl: item.image
  }))
};

export default function GalleryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-4 py-12">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Our Premium Bubble Tea & Fresh Drinks</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our bubble tea masterpieces through this visual journey. Each drink is crafted
              with premium ingredients, quality tea leaves, and authentic flavors to deliver an unforgettable taste experience.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => (
              <article key={item.id}>
                <Link href={`/dishes/${item.id}`} aria-label={`View details for ${item.name}`}>
                  <Card className="overflow-hidden transition-transform hover:scale-[1.02] duration-300">
                    <CardContent className="p-0">
                      <div className="relative aspect-[4/3]">
                        <Image
                          src={item.image}
                          alt={`${item.name} - ${item.description}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          loading={index < 3 ? "eager" : "lazy"}
                          quality={85}
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-sm text-muted-foreground mb-2">{item.category}</p>
                        <h2 className="text-xl font-semibold mb-2">{item.name}</h2>
                        <p className="text-muted-foreground">{item.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}