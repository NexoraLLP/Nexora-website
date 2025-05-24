"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, FileSpreadsheet, Copy } from "lucide-react"
import { useState } from "react"
import { useToast } from "@/hooks/use-toast"

export function GoogleSheetsSetupGuide() {
  const [copied, setCopied] = useState(false)
  const { toast } = useToast()

  const appsScriptCode = `
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.openById('1g9COUVaT_9fbe8sll9QnRkxy-73RtwVkVY7l5gpOONg').getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Add headers if sheet is empty
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, 9).setValues([[
        'Timestamp', 'First Name', 'Last Name', 'Email', 'Phone', 'Service', 'Message', 'Status', 'Source'
      ]]);
    }
    
    // Add the new row
    sheet.appendRow([
      data.timestamp,
      data.firstName,
      data.lastName,
      data.email,
      data.phone,
      data.service,
      data.message,
      data.status,
      data.source
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({success: true}))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({success: false, error: error.toString()}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
`

  const copyCode = () => {
    navigator.clipboard.writeText(appsScriptCode)
    setCopied(true)
    toast({
      title: "Code Copied!",
      description: "Google Apps Script code has been copied to clipboard",
    })
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Card className="max-w-4xl mx-auto bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileSpreadsheet className="h-6 w-6 text-green-600" />
          Google Sheets Integration Setup Guide
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg border border-green-200 dark:border-green-800">
          <p className="text-green-700 dark:text-green-300">
            ✅ Your Google Sheets file has been identified: <code>1g9COUVaT_9fbe8sll9QnRkxy-73RtwVkVY7l5gpOONg</code>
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
                <h4 className="font-medium">Open Google Apps Script</h4>
                <p className="text-sm text-muted-foreground">Go to script.google.com and create a new project</p>
                <Button variant="outline" size="sm" className="mt-2" asChild>
                  <a href="https://script.google.com" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Open Apps Script
                  </a>
                </Button>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                2
              </Badge>
              <div>
                <h4 className="font-medium">Copy the Apps Script Code</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  Replace the default code with this integration code:
                </p>
                <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg relative">
                  <pre className="text-xs overflow-x-auto">
                    <code>{appsScriptCode}</code>
                  </pre>
                  <Button variant="outline" size="sm" className="absolute top-2 right-2" onClick={copyCode}>
                    {copied ? "Copied!" : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                3
              </Badge>
              <div>
                <h4 className="font-medium">Deploy as Web App</h4>
                <p className="text-sm text-muted-foreground">
                  Click Deploy → New Deployment → Web App → Execute as "Me" → Access "Anyone"
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Badge variant="outline" className="mt-1">
                4
              </Badge>
              <div>
                <h4 className="font-medium">Copy Web App URL</h4>
                <p className="text-sm text-muted-foreground">
                  Add the deployment URL to your environment variables as GOOGLE_APPS_SCRIPT_URL
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 dark:bg-blue-950/30 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
          <h4 className="font-medium text-blue-700 dark:text-blue-300 mb-2">Expected Google Sheets Structure:</h4>
          <div className="text-sm text-blue-600 dark:text-blue-400 font-mono">
            A1: Timestamp | B1: First Name | C1: Last Name | D1: Email | E1: Phone
            <br />
            F1: Service | G1: Message | H1: Status | I1: Source
          </div>
        </div>

        <div className="bg-yellow-50 dark:bg-yellow-950/30 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <h4 className="font-medium text-yellow-700 dark:text-yellow-300 mb-2">Alternative Setup (API Key Method):</h4>
          <p className="text-sm text-yellow-600 dark:text-yellow-400">
            You can also use Google Sheets API with an API key. Enable Google Sheets API in Google Cloud Console and add
            the API key to your environment variables as GOOGLE_SHEETS_API_KEY.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
