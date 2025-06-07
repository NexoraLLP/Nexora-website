"use client"

import Head from "next/head"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Lightbulb, Award } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Nexora LLP | Digital Innovation in Surat, Gujarat</title>
        <meta
          name="description"
          content="Learn about Nexora LLP's journey, values, and team driving digital innovation in Surat. Custom software development, AI solutions, and more."
        />
        <meta
          name="keywords"
          content="About Nexora LLP, Software Company Surat, Digital Innovation, Software Development, AI Solutions, Nexora Team"
        />
        <meta name="author" content="Nexora LLP" />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="About Nexora LLP | Digital Innovation in Surat, Gujarat" />
        <meta property="og:description" content="Learn about Nexora LLP, a company dedicated to digital innovation and transformation. Specializing in software development and AI solutions in Surat." />
        <meta property="og:url" content="https://www.nexorallp.com/about" />
        <meta property="og:image" content="https://www.nexorallp.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="About Nexora LLP | Digital Innovation in Surat, Gujarat" />
        <meta name="twitter:description" content="Discover Nexora LLP's journey in driving digital transformation. Specializing in software development, AI, and more from Surat." />
        <meta name="twitter:image" content="https://www.nexorallp.com/og-image.jpg" />
        <link rel="canonical" href="https://www.nexorallp.com/about" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-background text-gray-900 dark:text-gray-100">
        <Navigation />

        {/* Hero Section */}
        <section className="pt-32 pb-20 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20 -z-10" />
          <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16 max-w-4xl mx-auto">
              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800 mb-4 inline-block">
                About Nexora LLP
              </Badge>
              <h1 className="text-5xl font-bold text-foreground mb-6">
                Innovating the{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  Digital Future
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Founded with a vision to transform businesses through technology, Nexora LLP has been at the forefront of digital innovation in Surat and beyond.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <article>
                <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
                <div className="space-y-6 text-muted-foreground max-w-xl">
                  <p>
                    Nexora LLP was born from a simple yet powerful idea: to bridge the gap between innovative technology and practical business solutions. Based in the vibrant city of Surat, we've grown from a small team of passionate developers to a comprehensive software development company.
                  </p>
                  <p>
                    Our journey began with a commitment to excellence and a deep understanding of our clients' needs. We believe that every business deserves access to cutting-edge technology solutions that drive growth and success.
                  </p>
                  <p>
                    Today, we continue to push boundaries, embrace new technologies, and deliver exceptional results for our clients across various industries.
                  </p>
                </div>
              </article>
              <aside className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-3xl opacity-30" />
                <Card className="relative bg-secondary/50 border-blue-500/30 backdrop-blur-sm">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
                      <div>
                        <div className="text-3xl font-bold text-foreground">2024</div>
                        <div className="text-muted-foreground">Founded</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-foreground">10+</div>
                        <div className="text-muted-foreground">Projects</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-foreground">5+</div>
                        <div className="text-muted-foreground">Clients</div>
                      </div>
                      <div>
                        <div className="text-3xl font-bold text-foreground">5+</div>
                        <div className="text-muted-foreground">Team Members</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-secondary/30">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-foreground mb-4">Our Values</h2>
              <p className="text-muted-foreground text-lg">The principles that guide everything we do</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto px-4 sm:px-0">
              {[ 
                {
                  icon: Target,
                  title: "Excellence",
                  description: "We strive for perfection in every project we undertake",
                },
                {
                  icon: Lightbulb,
                  title: "Innovation",
                  description: "We embrace new technologies and creative solutions",
                },
                {
                  icon: Users,
                  title: "Collaboration",
                  description: "We work closely with our clients as partners",
                },
                {
                  icon: Award,
                  title: "Quality",
                  description: "We deliver solutions that exceed expectations",
                },
              ].map((value, index) => (
                <Card
                  key={index}
                  className="bg-secondary/50 border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 group text-center"
                >
                  <CardContent className="p-6">
                    <value.icon className="h-12 w-12 text-blue-400 mb-4 mx-auto group-hover:text-indigo-400 transition-colors" />
                    <h3 className="text-xl font-semibold text-foreground mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold text-foreground mb-4">Let's Work Together</h2>
              <p className="text-muted-foreground text-lg">Ready to start your next project? Get in touch with us!</p>
            </div>
            <ContactForm />
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
