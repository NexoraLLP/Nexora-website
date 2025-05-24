import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Phone, Mail, MapPin, Clock } from "lucide-react"
import { ContactForm } from "@/components/contact-form"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 mb-4">Contact Us</Badge>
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

      {/* Contact Information */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  We're here to help you bring your ideas to life. Reach out to us through any of the following
                  channels.
                </p>
              </div>

              <div className="grid gap-6">
                <Card className="bg-card border-border hover:border-purple-500/50 transition-all duration-300">
                  <CardContent className="p-6 flex items-center space-x-4">
                    <Phone className="h-8 w-8 text-purple-400" />
                    <div>
                      <h3 className="text-foreground font-semibold">Phone</h3>
                      <p className="text-muted-foreground">+91 8200118646</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border hover:border-purple-500/50 transition-all duration-300">
                  <CardContent className="p-6 flex items-center space-x-4">
                    <Mail className="h-8 w-8 text-purple-400" />
                    <div>
                      <h3 className="text-foreground font-semibold">Email</h3>
                      <p className="text-muted-foreground">nexorabysurat@gmail.com</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border hover:border-purple-500/50 transition-all duration-300">
                  <CardContent className="p-6 flex items-center space-x-4">
                    <MapPin className="h-8 w-8 text-purple-400" />
                    <div>
                      <h3 className="text-foreground font-semibold">Location</h3>
                      <p className="text-muted-foreground">Surat, Gujarat, India</p>
                      <a
                        href="https://g.co/kgs/M1mjGvJ"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-purple-400 hover:text-cyan-400 transition-colors"
                      >
                        View on Google Maps
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-border hover:border-purple-500/50 transition-all duration-300">
                  <CardContent className="p-6 flex items-center space-x-4">
                    <Clock className="h-8 w-8 text-purple-400" />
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
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-slate-800/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Find Us</h2>
            <p className="text-muted-foreground">Located in the heart of Surat</p>
          </div>
          <Card className="bg-card border-border overflow-hidden">
            <CardContent className="p-0">
              <div className="aspect-video bg-slate-700 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-16 w-16 text-purple-400 mx-auto mb-4" />
                  <p className="text-foreground text-lg font-semibold">Nexora LLP</p>
                  <p className="text-muted-foreground">Surat, Gujarat, India</p>
                  <a
                    href="https://g.co/kgs/M1mjGvJ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-lg hover:from-purple-700 hover:to-cyan-700 transition-all"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
