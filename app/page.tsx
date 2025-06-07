import Head from "next/head"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  ArrowRight,
  Code,
  Smartphone,
  Globe,
  Zap,
  Users,
  Award,
  ChevronRight,
  MapPin,
} from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function HomePage() {
  const services = [
    {
      icon: Globe,
      title: "Website Development",
      description: "Custom websites built with modern technologies and responsive design",
    },
    {
      icon: Smartphone,
      title: "Mobile Applications",
      description: "Native and cross-platform mobile apps for iOS and Android",
    },
    {
      icon: Code,
      title: "Software Solutions",
      description: "Custom software development tailored to your business needs",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Speed up your applications and improve user experience",
    },
    {
      icon: Users,
      title: "Consulting Services",
      description: "Expert guidance on technology strategy and implementation",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "Comprehensive testing to ensure flawless software delivery",
    },
  ]

  const whyChoosePoints = [
    "Expert team with 1+ years of experience",
    "Cutting-edge technology stack",
    "24/7 customer support",
    "Agile development methodology",
    "Competitive pricing",
    "On-time project delivery",
  ]

  return (
    <>
      <Head>
        <title>Nexora LLP | Leading Software Solutions in Surat, Gujarat</title>
        <meta
          name="description"
          content="Nexora LLP offers website development, mobile applications, software solutions, and IT consulting in Surat, Gujarat. Transform your ideas into digital reality."
        />
        <meta name="keywords" content="Software Development, Website Development, Mobile Apps, IT Consulting, Nexora LLP, Surat, Digital Solutions" />
        <meta name="author" content="Nexora LLP" />
        <meta name="robots" content="index, follow" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Nexora LLP | Leading Software Solutions in Surat, Gujarat" />
        <meta property="og:description" content="Transform your ideas into digital reality with Nexora LLP. We specialize in website development, mobile apps, and software solutions in Surat, Gujarat." />
        <meta property="og:url" content="https://www.nexorallp.com/" />
        <meta property="og:image" content="https://www.nexorallp.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Nexora LLP | Leading Software Solutions in Surat, Gujarat" />
        <meta name="twitter:description" content="Transform your ideas into digital reality with Nexora LLP. We specialize in website development, mobile apps, and software solutions." />
        <meta name="twitter:image" content="https://www.nexorallp.com/og-image.jpg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href="https://www.nexorallp.com/" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-background text-gray-900 dark:text-gray-100">
        <Navigation />

        {/* Hero Section */}
        <header
          role="banner"
          className="relative overflow-hidden pt-20"
          aria-label="Hero section introducing Nexora LLP"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20" />
          <div className="container mx-auto px-6 py-20 relative">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 max-w-xl">
                <Badge
                  className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800 inline-flex items-center text-sm font-medium"
                  aria-label="Leading Software Solutions badge"
                >
                  🚀 Leading Software Solutions
                </Badge>
                <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight">
                  Welcome to{" "}
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                    Nexora LLP
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Transforming ideas into powerful digital solutions. We specialize in cutting-edge website development and innovative software solutions based in Surat, Gujarat.
                </p>
                <nav aria-label="Call to action buttons" className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                    aria-label="Get started with Nexora LLP"
                  >
                    Get Started <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30"
                    aria-label="View portfolio of Nexora LLP"
                  >
                    View Portfolio
                  </Button>
                </nav>
              </div>
              <aside aria-label="Statistics card" className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-3xl opacity-20 pointer-events-none" />
                <Card className="relative bg-card border-border backdrop-blur-sm shadow-xl">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-2 gap-6 text-center">
                      <StatItem number="10+" label="Projects Completed" />
                      <StatItem number="5+" label="Happy Clients" />
                      <StatItem number="1+" label="Years Experience" />
                      <StatItem number="24/7" label="Support" />
                    </div>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </header>

        {/* Services Section */}
        <section
          id="services"
          aria-label="Our services"
          className="py-20 bg-muted/30"
        >
          <div className="container mx-auto px-6">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl font-bold mb-4">Our Services</h2>
              <p className="text-muted-foreground text-lg">
                We offer comprehensive digital solutions to help your business thrive in the modern world.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <Card
                  key={i}
                  className="bg-card border-border hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 group hover:shadow-lg"
                  tabIndex={0}
                  aria-label={`${service.title} service card`}
                >
                  <CardContent className="p-6">
                    <service.icon
                      className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                      aria-hidden="true"
                    />
                    <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section
          id="why-choose-us"
          aria-label="Reasons to choose Nexora LLP"
          className="py-20"
        >
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <article>
                <h2 className="text-4xl font-bold mb-6">Why Choose Nexora LLP?</h2>
                <ul className="space-y-6 list-none">
                  {whyChoosePoints.map((point, idx) => (
                    <li key={idx} className="flex items-center space-x-3">
                      <ChevronRight
                        className="h-5 w-5 text-blue-600 dark:text-blue-400 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <aside className="space-y-6">
                <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800">
                  <CardContent className="p-6 flex items-center space-x-3">
                    <MapPin
                      className="h-5 w-5 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-xl font-semibold">Based in Surat</h3>
                      <p className="text-muted-foreground">Local expertise with global standards</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border-indigo-200 dark:border-indigo-800">
                  <CardContent className="p-6 flex items-center space-x-3">
                    <Zap
                      className="h-5 w-5 text-indigo-600 dark:text-indigo-400"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-xl font-semibold">Innovation First</h3>
                      <p className="text-muted-foreground">We stay ahead of technology trends</p>
                    </div>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section
          id="contact"
          aria-label="Contact Nexora LLP"
          className="py-20 bg-muted/30"
        >
          <div className="container mx-auto px-6 max-w-3xl">
            <header className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
              <p className="text-muted-foreground text-lg">
                Ready to start your next project? Contact us today!
              </p>
            </header>
            
            <ContactForm />
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}

function StatItem({
  number,
  label,
}: {
  number: string
  label: string
}) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold">{number}</div>
      <div className="text-muted-foreground">{label}</div>
    </div>
  )
}
