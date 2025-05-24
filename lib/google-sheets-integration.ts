// Google Sheets Integration using Google Sheets API
interface SheetRowData {
  timestamp: string
  firstName: string
  lastName: string
  email: string
  phone: string
  service: string
  message: string
  status: string
  source: string
}

export class GoogleSheetsIntegration {
  private spreadsheetId: string
  private apiKey: string | undefined

  constructor() {
    // Your Google Sheets ID from the URL
    this.spreadsheetId = "1g9COUVaT_9fbe8sll9QnRkxy-73RtwVkVY7l5gpOONg"
    this.apiKey = process.env.GOOGLE_SHEETS_API_KEY
  }

  // Add row to Google Sheets using Google Apps Script Web App
  async addRowToSheet(data: SheetRowData): Promise<boolean> {
    try {
      // Method 1: Using Google Apps Script Web App (Recommended)
      const webAppUrl = process.env.GOOGLE_APPS_SCRIPT_URL

      if (webAppUrl) {
        const response = await fetch(webAppUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        })

        return response.ok
      }

      // Method 2: Direct API call (requires authentication)
      if (this.apiKey) {
        return await this.addRowViaAPI(data)
      }

      // Method 3: Fallback - log data for manual entry
      console.log("Google Sheets integration not configured. Data:", data)
      return true
    } catch (error) {
      console.error("Error adding row to Google Sheets:", error)
      return false
    }
  }

  // Direct API method (requires service account or OAuth)
  private async addRowViaAPI(data: SheetRowData): Promise<boolean> {
    try {
      const range = "Sheet1!A:I" // Adjust range as needed
      const values = [
        [
          data.timestamp,
          data.firstName,
          data.lastName,
          data.email,
          data.phone,
          data.service,
          data.message,
          data.status,
          data.source,
        ],
      ]

      const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/${range}:append?valueInputOption=RAW&key=${this.apiKey}`

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values,
        }),
      })

      return response.ok
    } catch (error) {
      console.error("Error with direct API call:", error)
      return false
    }
  }

  // Setup headers in Google Sheets
  async setupSheetHeaders(): Promise<boolean> {
    try {
      const headers = [
        "Timestamp",
        "First Name",
        "Last Name",
        "Email",
        "Phone",
        "Service",
        "Message",
        "Status",
        "Source",
      ]

      const range = "Sheet1!A1:I1"
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}/values/${range}?valueInputOption=RAW&key=${this.apiKey}`

      const response = await fetch(url, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values: [headers],
        }),
      })

      return response.ok
    } catch (error) {
      console.error("Error setting up headers:", error)
      return false
    }
  }
}
