import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TestIntegrationButton } from "@/components/test-integration-button"
import { GoogleSheetsSetupGuide } from "@/components/google-sheets-setup-guide"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { FileSpreadsheet, Settings, Database } from "lucide-react"

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800 mb-4">
              Admin Panel
            </Badge>
            <h1 className="text-4xl font-bold text-foreground mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                System Administration
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Manage your Google Sheets integration and test system functionality
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileSpreadsheet className="h-5 w-5 text-green-600" />
                  Google Sheets
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  Your contact form data is automatically saved to Google Sheets
                </p>
                <TestIntegrationButton />
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-5 w-5 text-blue-600" />
                  Data Structure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">Current fields:</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Timestamp</li>
                  <li>• Contact Details</li>
                  <li>• Service Interest</li>
                  <li>• Message & Status</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Settings className="h-5 w-5 text-purple-600" />
                  Configuration
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-2">Environment:</p>
                <div className="space-y-2">
                  <Badge variant="outline" className="text-xs">
                    ✅ GOOGLE_APPS_SCRIPT_URL
                  </Badge>
                  <Badge variant="outline" className="text-xs">
                    ✅ Sheets ID Configured
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <GoogleSheetsSetupGuide />
        </div>
      </section>

      <Footer />
    </div>
  )
}
