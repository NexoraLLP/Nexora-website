import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Users, Target, Lightbulb, Award } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-950/20 dark:to-indigo-950/20" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800 mb-4">
              About Nexora LLP
            </Badge>
            <h1 className="text-5xl font-bold text-foreground mb-6">
              Innovating the{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Digital Future
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Founded with a vision to transform businesses through technology, Nexora LLP has been at the forefront of
              digital innovation in Surat and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  Nexora LLP was born from a simple yet powerful idea: to bridge the gap between innovative technology
                  and practical business solutions. Based in the vibrant city of Surat, we've grown from a small team of
                  passionate developers to a comprehensive software development company.
                </p>
                <p>
                  Our journey began with a commitment to excellence and a deep understanding of our clients' needs. We
                  believe that every business deserves access to cutting-edge technology solutions that drive growth and
                  success.
                </p>
                <p>
                  Today, we continue to push boundaries, embrace new technologies, and deliver exceptional results for
                  our clients across various industries.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-3xl blur-3xl opacity-30" />
              <Card className="relative bg-secondary/50 border-blue-500/30 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">2019</div>
                      <div className="text-muted-foreground">Founded</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">100+</div>
                      <div className="text-muted-foreground">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">50+</div>
                      <div className="text-muted-foreground">Clients</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-foreground">10+</div>
                      <div className="text-muted-foreground">Team Members</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Values</h2>
            <p className="text-muted-foreground text-lg">The principles that guide everything we do</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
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

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Our Team</h2>
            <p className="text-muted-foreground text-lg">Meet the talented individuals behind Nexora LLP</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Patel",
                role: "Founder & CEO",
                image: "/placeholder.svg?height=300&width=300&query=professional indian male ceo",
              },
              {
                name: "Priya Sharma",
                role: "Lead Developer",
                image: "/placeholder.svg?height=300&width=300&query=professional indian female developer",
              },
              {
                name: "Amit Kumar",
                role: "UI/UX Designer",
                image: "/placeholder.svg?height=300&width=300&query=professional indian male designer",
              },
            ].map((member, index) => (
              <Card
                key={index}
                className="bg-secondary/50 border-blue-500/30 hover:border-blue-500/50 transition-all duration-300 group"
              >
                <CardContent className="p-6 text-center">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                  <p className="text-blue-400">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Let's Work Together</h2>
            <p className="text-muted-foreground text-lg">Ready to start your next project? Get in touch with us!</p>
          </div>
          <ContactForm />
        </div>
      </section>

      <Footer />
    </div>
  )
}
