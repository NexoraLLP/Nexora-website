import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Globe, Code, Database, Cloud, Shield, ArrowRight, Users, Brain, Palette } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ServicesPage() {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored software solutions built to meet your specific business requirements",
      features: ["Custom Development", "Scalable Architecture", "Modern Technologies", "Full Documentation"],
      price: "Starting from ₹75,000",
    },
    {
      icon: Globe,
      title: "Web & Mobile App Development",
      description: "Responsive websites and mobile applications for all platforms",
      features: ["Responsive Design", "Cross-platform", "SEO Optimized", "App Store Ready"],
      price: "Starting from ₹50,000",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning Solutions",
      description: "Intelligent solutions powered by artificial intelligence and machine learning",
      features: ["AI Integration", "Data Analytics", "Predictive Models", "Automation"],
      price: "Starting from ₹1,00,000",
    },
    {
      icon: Cloud,
      title: "SaaS Product Development",
      description: "End-to-end SaaS product development from concept to deployment",
      features: ["Multi-tenant Architecture", "Subscription Management", "API Development", "Cloud Deployment"],
      price: "Starting from ₹1,50,000",
    },
    {
      icon: Shield,
      title: "Cloud & DevOps Services",
      description: "Cloud infrastructure setup and DevOps implementation",
      features: ["AWS/Azure Setup", "CI/CD Pipelines", "Container Orchestration", "Monitoring"],
      price: "Starting from ₹40,000",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "User-centered design that creates exceptional user experiences",
      features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
      price: "Starting from ₹30,000",
    },
    {
      icon: Database,
      title: "API Development & Integration",
      description: "Robust APIs and seamless third-party integrations",
      features: ["RESTful APIs", "GraphQL", "Third-party Integration", "API Documentation"],
      price: "Starting from ₹25,000",
    },
    {
      icon: Users,
      title: "Ongoing Maintenance & Support",
      description: "Continuous support and maintenance for your applications",
      features: ["24/7 Support", "Regular Updates", "Performance Monitoring", "Bug Fixes"],
      price: "Starting from ₹15,000/month",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800 mb-4">
              Our Services
            </Badge>
            <h1 className="text-5xl font-bold text-foreground mb-6">
              Comprehensive{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Digital Solutions
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              From concept to deployment, we offer end-to-end technology services to help your business succeed in the
              digital world.
            </p>
          </div>
        </div>
      </section>

      <br />
      <br />

      {/* Services Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 group hover:shadow-lg"
              >
                <CardHeader>
                  <service.icon className="h-12 w-12 text-blue-600 dark:text-blue-400 mb-4 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                  <CardTitle className="text-foreground text-xl">{service.title}</CardTitle>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-muted-foreground flex items-center">
                          <ArrowRight className="h-4 w-4 text-blue-600 dark:text-blue-400 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="pt-4 border-t border-border">
                      <p className="text-blue-600 dark:text-blue-400 font-semibold">{service.price}</p>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                      Get Quote
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Process</h2>
            <p className="text-muted-foreground text-lg">How we deliver exceptional results</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery",
                description: "We understand your requirements and goals",
              },
              {
                step: "02",
                title: "Planning",
                description: "We create a detailed project roadmap",
              },
              {
                step: "03",
                title: "Development",
                description: "We build your solution with precision",
              },
              {
                step: "04",
                title: "Delivery",
                description: "We deploy and provide ongoing support",
              },
            ].map((process, index) => (
              <Card
                key={index}
                className="bg-card border-border text-center hover:shadow-lg transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-4">{process.step}</div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{process.title}</h3>
                  <p className="text-muted-foreground">{process.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Technologies We Use</h2>
            <p className="text-muted-foreground text-lg">Cutting-edge tools and frameworks</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              "React",
              "Next.js",
              "Node.js",
              "Python",
              "Flutter",
              "React Native",
              "AWS",
              "MongoDB",
              "PostgreSQL",
              "Docker",
              "Kubernetes",
              "TypeScript",
            ].map((tech, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 group"
              >
                <CardContent className="p-4 text-center">
                  <p className="text-foreground font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {tech}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Meet Our Founders</h2>
            <p className="text-muted-foreground text-lg">The visionary leaders behind Nexora LLP</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {[
              {
                name: "Dhruv Chothani",
                role: "Founder & CEO",
                image: "https://media.licdn.com/dms/image/v2/D4D03AQGezqhwfsLYtQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1712565261271?e=2147483647&v=beta&t=iV_xKypPksfXKdRqUqiBcELUtpHmbjQ-uefn28V0knY",
              },
              {
                name: "Daksh Rakholiya",
                role: "Founder & CEO",
                image: "https://media.licdn.com/dms/image/v2/D4D03AQEC-dlQkW0fCQ/profile-displayphoto-shrink_200_200/B4DZXGmQ3RG8AY-/0/1742793695737?e=2147483647&v=beta&t=0sI242s7cZnxcbikfwT69bmcPNzn__f6nbFzm3iGUUc",
              },
            ].map((founder, index) => (
              <Card
                key={index}
                className="bg-card border-border hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300 group"
              >
                <CardContent className="p-8 text-center">
                  <img
                    src={founder.image || "/placeholder.svg"}
                    alt={founder.name}
                    className="w-32 h-32 rounded-full mx-auto mb-6 object-cover border-4 border-blue-100 dark:border-blue-900"
                  />
                  <h3 className="text-2xl font-semibold text-foreground mb-2">{founder.name}</h3>
                  <p className="text-blue-600 dark:text-blue-400 font-medium text-lg">{founder.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">Why Choose Our Services?</h3>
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
                    <ArrowRight className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <span className="text-muted-foreground">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/30 dark:to-indigo-950/30 border-blue-200 dark:border-blue-800">
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold text-foreground mb-2">Quality Assurance</h4>
                  <p className="text-muted-foreground">Rigorous testing and quality control processes</p>
                </CardContent>
              </Card>
              <Card className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-950/30 dark:to-blue-950/30 border-indigo-200 dark:border-indigo-800">
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold text-foreground mb-2">Scalable Solutions</h4>
                  <p className="text-muted-foreground">Built to grow with your business needs</p>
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
            <h2 className="text-4xl font-bold text-foreground mb-4">Ready to Get Started?</h2>
            <p className="text-muted-foreground text-lg">Let's discuss your project requirements</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  )
}
