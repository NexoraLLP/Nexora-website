import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Code, Smartphone, Globe, Zap, Users, Award, ChevronRight, MapPin } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800">
                🚀 Leading Software Solutions
              </Badge>
              <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight">
                Welcome to{" "}
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                  Nexora LLP
                </span>
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transforming ideas into powerful digital solutions. We specialize in cutting-edge website development
                and innovative software solutions based in Surat, Gujarat.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white"
                >
                  Get Started <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30"
                >
                  View Portfolio
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-3xl opacity-20" />
              <Card className="relative bg-card border-border backdrop-blur-sm shadow-xl">
                <CardContent className="p-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">100+</div>
                      <div className="text-muted-foreground">Projects Completed</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">50+</div>
                      <div className="text-muted-foreground">Happy Clients</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">5+</div>
                      <div className="text-muted-foreground">Years Experience</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">24/7</div>
                      <div className="text-muted-foreground">Support</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Services</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We offer comprehensive digital solutions to help your business thrive in the modern world
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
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
            ].map((service, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 group hover:shadow-lg"
              >
                <CardContent className="p-6">
                  <service.icon className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Why Choose Nexora LLP?</h2>
              <div className="space-y-6">
                {[
                  "Expert team with 5+ years of experience",
                  "Cutting-edge technology stack",
                  "24/7 customer support",
                  "Agile development methodology",
                  "Competitive pricing",
                  "On-time project delivery",
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <ChevronRight className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <span className="text-muted-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="text-xl font-semibold text-foreground">Based in Surat</h3>
                  </div>
                  <p className="text-muted-foreground">Local expertise with global standards</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border-indigo-200 dark:border-indigo-800">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-2">
                    <Zap className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                    <h3 className="text-xl font-semibold text-foreground">Innovation First</h3>
                  </div>
                  <p className="text-muted-foreground">We stay ahead of technology trends</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Get In Touch</h2>
            <p className="text-muted-foreground text-lg">Ready to start your next project? Contact us today!</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  )
}
