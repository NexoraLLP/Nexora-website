"use client"

import Head from "next/head"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact Nexora LLP | Software Solutions in Surat, Gujarat</title>
        <meta
          name="description"
          content="Get in touch with Nexora LLP for custom software development, web & mobile apps, AI solutions, and more. Based in Surat, Gujarat."
        />
        <meta name="keywords" content="Contact, Nexora LLP, Software Solutions, Surat, Gujarat, Custom Software, Mobile App Development" />
        <meta name="author" content="Nexora LLP" />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Contact Nexora LLP | Software Solutions in Surat, Gujarat" />
        <meta property="og:description" content="Contact Nexora LLP for software development, mobile apps, AI solutions, and more. We're based in Surat, Gujarat." />
        <meta property="og:url" content="https://www.nexorallp.com/contact" />
        <meta property="og:image" content="https://www.nexorallp.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Nexora LLP | Software Solutions in Surat, Gujarat" />
        <meta name="twitter:description" content="Get in touch with Nexora LLP for cutting-edge digital solutions including custom software, web & mobile apps, AI solutions, and more." />
        <meta name="twitter:image" content="https://www.nexorallp.com/og-image.jpg" />
        <link rel="canonical" href="https://www.nexorallp.com/contact" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-background text-gray-900 dark:text-gray-100">
        <Navigation />

        {/* Hero Section */}
        <section className="pt-32 pb-20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-16">
              <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 mb-4 inline-flex items-center text-sm font-medium">
                Contact Us
              </Badge>
              <h1 className="text-5xl font-bold text-foreground mb-6">
                Let's{" "}
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                  Connect
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Ready to transform your business with cutting-edge technology? Get in touch with our team today.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Information & Form Section */}
        <section className="py-20">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Details */}
              <div className="space-y-8 px-4 sm:px-0">
                <header>
                  <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
                  <p className="text-muted-foreground text-lg mb-8">
                    We're here to help you bring your ideas to life. Reach out to us through any of the following channels.
                  </p>
                </header>

                <div className="grid gap-6">
                  <Card className="bg-card border-border hover:border-purple-500/50 transition-all duration-300">
                    <CardContent className="p-6 flex items-center space-x-4">
                      <Phone className="h-8 w-8 text-purple-400" aria-hidden="true" />
                      <div>
                        <h3 className="text-foreground font-semibold">Phone</h3>
                        <p className="text-muted-foreground">
                          <a href="tel:+918200118646" className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400">
                            +91 82001 18646
                          </a>
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-card border-border hover:border-purple-500/50 transition-all duration-300">
                    <CardContent className="p-6 flex items-center space-x-4">
                      <Mail className="h-8 w-8 text-purple-400" aria-hidden="true" />
                      <div>
                        <h3 className="text-foreground font-semibold">Email</h3>
                        <p className="text-muted-foreground">
                          <a href="mailto:nexorabysurat@gmail.com" className="hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400">
                            nexorabysurat@gmail.com
                          </a>
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-card border-border hover:border-purple-500/50 transition-all duration-300">
                    <CardContent className="p-6 flex items-center space-x-4">
                      <MapPin className="h-8 w-8 text-purple-400" aria-hidden="true" />
                      <div>
                        <h3 className="text-foreground font-semibold">Location</h3>
                        <p className="text-muted-foreground">Surat, Gujarat, India</p>
                        <a
                          href="https://g.co/kgs/M1mjGvJ"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Open Nexora LLP location on Google Maps"
                          className="text-purple-400 hover:text-cyan-400 transition-colors"
                        >
                          View on Google Maps
                        </a>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="bg-card border-border hover:border-purple-500/50 transition-all duration-300">
                    <CardContent className="p-6 flex items-center space-x-4">
                      <Clock className="h-8 w-8 text-purple-400" aria-hidden="true" />
                      <div>
                        <h3 className="text-foreground font-semibold">Business Hours</h3>
                        <p className="text-muted-foreground">Mon - Fri: 9:00 AM - 6:00 PM</p>
                        <p className="text-muted-foreground">Sat: 10:00 AM - 4:00 PM</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Contact Form */}
              <div className="px-4 sm:px-0">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 bg-slate-800/30">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-12 px-4 sm:px-0">
              <h2 className="text-3xl font-bold text-foreground mb-4">Find Us</h2>
              <p className="text-muted-foreground">Located in the heart of Surat</p>
            </div>
            <Card className="bg-card border-border overflow-hidden rounded-lg shadow-lg">
              <CardContent className="p-0">
                <iframe
                  title="Nexora LLP Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3669.309760313378!2d72.8309706750333!3d21.17024058590517!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc5e3c9ebdc3b%3A0x44ab4624e99522d7!2sSurat%2C%20Gujarat%2C%20India!5e0!3m2!1sen!2sus!4v1692968585600!5m2!1sen!2sus"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-b-lg"
                />
              </CardContent>
            </Card>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
