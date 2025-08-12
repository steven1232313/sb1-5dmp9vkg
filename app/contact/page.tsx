import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { MapPin, Phone, Clock } from 'lucide-react'

export const metadata = {
  title: 'Contact Us | Sharetea Location & Hours',
  description: 'Contact Sharetea for orders and inquiries. Find our Surrey location at 13402 104 Ave #101 with phone number and hours.',
  keywords: ['contact sharetea', 'bubble tea Surrey', 'Surrey tea shop', 'store hours', 'phone number'],
  openGraph: {
    title: 'Contact Sharetea | Surrey Location',
    description: 'Get in touch with us for orders and inquiries. Located in Surrey, BC.',
  }
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ContactPage',
  mainEntity: {
    '@type': 'FoodEstablishment',
    name: 'Sharetea',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+1-604-498-6922',
      contactType: 'customer service',
      areaServed: 'Surrey, BC',
      availableLanguage: 'English'
    }
  }
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      <div className="min-h-screen pt-20">
        <div className="container mx-auto px-4 py-12">
          <header className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Have a question or want to place an order? We're here to help.
              Fill out the form below or contact us directly at our Surrey location.
            </p>
          </header>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <section aria-labelledby="contact-form">
              <Card>
                <CardHeader>
                  <h2 id="contact-form" className="text-2xl font-semibold">Send us a Message</h2>
                </CardHeader>
                <CardContent>
                  <form 
                    className="space-y-4"
                    name="contact"
                    method="POST"
                    data-netlify="true"
                    netlify-honeypot="bot-field"
                  >
                    <input type="hidden" name="form-name" value="contact" />
                    <p className="hidden">
                      <label>
                        Don't fill this out if you're human: <input name="bot-field" />
                      </label>
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="firstName" className="block text-sm font-medium mb-2">First Name</label>
                        <Input id="firstName" name="firstName" placeholder="John" required aria-describedby="firstName-help" />
                      </div>
                      <div>
                        <label htmlFor="lastName" className="block text-sm font-medium mb-2">Last Name</label>
                        <Input id="lastName" name="lastName" placeholder="Doe" required aria-describedby="lastName-help" />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium mb-2">Phone</label>
                      <Input id="phone" name="phone" type="tel" placeholder="(604) 498-6922" required aria-describedby="phone-help" />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="How can we help you?"
                        className="min-h-[150px]"
                        required
                        aria-describedby="message-help"
                      />
                    </div>
                    <Button type="submit" className="w-full" aria-label="Send message to Sharetea">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </section>

            {/* Contact Information */}
            <section aria-labelledby="location-info">
              <h2 id="location-info" className="sr-only">Location Information</h2>
              <div className="space-y-8">
                {/* Vancouver Location */}
                <Card>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-4">Surrey Location</h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-4">
                        <MapPin className="w-6 h-6 text-primary" aria-hidden="true" />
                        <div>
                          <h4 className="font-semibold mb-1">Address</h4>
                          <address className="text-muted-foreground not-italic">
                            13402 104 Ave #101<br />
                            Surrey, BC V3T 1V6
                          </address>
                        </div>
                      </div>
                      <div className="flex items-start space-x-4">
                        <Phone className="w-6 h-6 text-primary" aria-hidden="true" />
                        <div>
                          <h4 className="font-semibold mb-1">Phone</h4>
                          <a href="tel:+12363086991" className="text-muted-foreground hover:text-primary transition-colors">
                            (604) 498-6922
                          </a>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Hours */}
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <Clock className="w-6 h-6 text-primary" aria-hidden="true" />
                      <div>
                        <h3 className="font-semibold mb-2">Hours</h3>
                        <div className="text-muted-foreground space-y-1">
                          <div className="flex justify-between">
                            <span>Monday:</span>
                            <time>12:00pm - 10:00pm</time>
                          </div>
                          <div className="flex justify-between">
                            <span>Tuesday:</span>
                            <time>12:00pm - 10:00pm</time>
                          </div>
                          <div className="flex justify-between">
                            <span>Wednesday:</span>
                            <time>12:00pm - 10:00pm</time>
                          </div>
                          <div className="flex justify-between">
                            <span>Thursday:</span>
                            <time>12:00pm - 10:00pm</time>
                          </div>
                          <div className="flex justify-between">
                            <span>Friday:</span>
                            <time>12:00pm - 10:00pm</time>
                          </div>
                          <div className="flex justify-between">
                            <span>Saturday:</span>
                            <time>12:00pm - 10:00pm</time>
                          </div>
                          <div className="flex justify-between">
                            <span>Sunday:</span>
                            <time>12:00pm - 10:00pm</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </div>
        </div>
      </div>
    </>
  )
}