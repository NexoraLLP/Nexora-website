import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, FileSpreadsheet } from "lucide-react"

export function ExcelSetupGuide() {
  return (
    <Card className="max-w-4xl mx-auto bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileSpreadsheet className="h-6 w-6 text-green-600" />
          Excel Integration Setup Guide
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
          <p className="text-green-700 dark:text-green-300">
            ✅ Your Excel file has been identified: <code>EUbMjS6cbFFGuI0FpF_cDMsBiC89hRzKVgqiC8KQy9qItw</code>
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Setup Steps:</h3>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                1
              </Badge>
              <div>
                <h4 className="font-medium">Register Azure AD Application</h4>
                <p className="text-sm text-muted-foreground">
                  Go to Azure Portal → App registrations → New registration
                </p>
                <Button variant="outline" size="sm" className="mt-2">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Open Azure Portal
                </Button>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                2
              </Badge>
              <div>
                <h4 className="font-medium">Configure API Permissions</h4>
                <p className="text-sm text-muted-foreground">
                  Add Microsoft Graph permissions: Files.ReadWrite, Sites.ReadWrite.All
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                3
              </Badge>
              <div>
                <h4 className="font-medium">Get Credentials</h4>
                <p className="text-sm text-muted-foreground">
                  Copy Client ID, Client Secret, and Tenant ID to your .env.local file
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                4
              </Badge>
              <div>
                <h4 className="font-medium">Setup Excel Headers</h4>
                <p className="text-sm text-muted-foreground">
                  Your Excel file should have these columns: Timestamp, First Name, Last Name, Email, Phone, Service,
                  Message, Status
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
          <h4 className="font-medium text-blue-700 dark:text-blue-300 mb-2">Expected Excel Structure:</h4>
          <div className="text-sm text-blue-600 dark:text-blue-400 font-mono">
            A1: Timestamp | B1: First Name | C1: Last Name | D1: Email
            <br />
            E1: Phone | F1: Service | G1: Message | H1: Status
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
