import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border" aria-label="Site footer">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Nexora LLP
              </span>
            </h3>
            <p className="text-muted-foreground max-w-sm">
              Transforming businesses through innovative technology solutions. Based in Surat, serving clients globally.
            </p>
            <nav aria-label="Social media links" className="flex space-x-4 mt-4">
              {[
                { Icon: Facebook, href: "https://www.facebook.com/nexorallp", label: "Facebook" },
                { Icon: Twitter, href: "https://twitter.com/nexorallp", label: "Twitter" },
                { Icon: Linkedin, href: "https://www.linkedin.com/company/nexorallp", label: "LinkedIn" },
                { Icon: Instagram, href: "https://www.instagram.com/nexorallp", label: "Instagram" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <Icon className="h-5 w-5 cursor-pointer" />
                </a>
              ))}
            </nav>
          </div>

          {/* Quick Links */}
          <nav className="space-y-4" aria-label="Quick navigation links">
            <h4 className="text-lg font-semibold text-foreground">Quick Links</h4>
            <div className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/services", label: "Services" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="block text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </nav>

          {/* Services */}
          <nav className="space-y-4" aria-label="Services navigation links">
            <h4 className="text-lg font-semibold text-foreground">Services</h4>
            <div className="space-y-2 text-muted-foreground">
              <p>Website Development</p>
              <p>Mobile Apps</p>
              <p>Custom Software</p>
              <p>Cloud Solutions</p>
            </div>
          </nav>

          {/* Contact Info */}
          <address className="space-y-4 not-italic">
            <h4 className="text-lg font-semibold text-foreground">Contact Info</h4>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <a href="tel:+918200118646" className="text-muted-foreground hover:underline">
                +91 8200118646
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <a href="mailto:nexorabysurat@gmail.com" className="text-muted-foreground hover:underline">
                nexorabysurat@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
              <span className="text-muted-foreground">Surat, Gujarat, India</span>
            </div>
          </address>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm sm:text-base">
            © 2024 Nexora LLP. All rights reserved. | Designed with ❤️ in Surat
          </p>
        </div>
      </div>
    </footer>
  )
}
