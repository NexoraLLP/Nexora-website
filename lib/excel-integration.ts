// Excel Integration Utility Functions
// This file contains the logic for integrating with Microsoft Excel via Graph API

interface ExcelRowData {
  timestamp: string
  firstName: string
  lastName: string
  email: string
  phone: string
  service: string
  message: string
  status: string
}

export class ExcelIntegration {
  private accessToken: string | null = null
  private fileId: string

  constructor(fileId: string) {
    // Extract file ID from OneDrive URL
    // Your URL: https://1drv.ms/x/c/997462622abd74a2/EUbMjS6cbFFGuI0FpF_cDMsBiC89hRzKVgqiC8KQy9qItw
    // The file ID would be: EUbMjS6cbFFGuI0FpF_cDMsBiC89hRzKVgqiC8KQy9qItw
    this.fileId = fileId
  }

  // Get access token for Microsoft Graph API
  async getAccessToken(): Promise<string> {
    // In production, you would implement OAuth2 flow here
    // This is a placeholder for the authentication process

    const clientId = process.env.MICROSOFT_CLIENT_ID
    const clientSecret = process.env.MICROSOFT_CLIENT_SECRET
    const tenantId = process.env.MICROSOFT_TENANT_ID

    if (!clientId || !clientSecret || !tenantId) {
      throw new Error("Microsoft Graph API credentials not configured")
    }

    const tokenUrl = `https://login.microsoftonline.com/${tenantId}/oauth2/v2.0/token`

    const response = await fetch(tokenUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        client_id: clientId,
        client_secret: clientSecret,
        scope: "https://graph.microsoft.com/.default",
        grant_type: "client_credentials",
      }),
    })

    const data = await response.json()
    this.accessToken = data.access_token
    return this.accessToken
  }

  // Add row to Excel file
  async addRowToExcel(data: ExcelRowData): Promise<boolean> {
    try {
      if (!this.accessToken) {
        await this.getAccessToken()
      }

      const worksheetName = "Sheet1" // Change this to your worksheet name
      const tableName = "ContactFormData" // Change this to your table name if you have one

      // Prepare the row data
      const rowValues = [
        data.timestamp,
        data.firstName,
        data.lastName,
        data.email,
        data.phone,
        data.service,
        data.message,
        data.status,
      ]

      // Add row to Excel table (if you have a table)
      const tableUrl = `https://graph.microsoft.com/v1.0/me/drive/items/${this.fileId}/workbook/worksheets/${worksheetName}/tables/${tableName}/rows/add`

      // Or add to a range (if you don't have a table)
      const rangeUrl = `https://graph.microsoft.com/v1.0/me/drive/items/${this.fileId}/workbook/worksheets/${worksheetName}/range(address='A:H')/insert`

      const response = await fetch(tableUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values: [rowValues],
        }),
      })

      if (!response.ok) {
        // If table doesn't exist, try adding to range
        const rangeResponse = await fetch(rangeUrl, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${this.accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            values: [rowValues],
          }),
        })

        return rangeResponse.ok
      }

      return true
    } catch (error) {
      console.error("Error adding row to Excel:", error)
      return false
    }
  }

  // Create Excel table with headers (run this once to set up your Excel file)
  async createExcelTable(): Promise<boolean> {
    try {
      if (!this.accessToken) {
        await this.getAccessToken()
      }

      const worksheetName = "Sheet1"
      const headers = ["Timestamp", "First Name", "Last Name", "Email", "Phone", "Service", "Message", "Status"]

      // Add headers to the first row
      const headerUrl = `https://graph.microsoft.com/v1.0/me/drive/items/${this.fileId}/workbook/worksheets/${worksheetName}/range(address='A1:H1')`

      await fetch(headerUrl, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          values: [headers],
        }),
      })

      // Create a table
      const tableUrl = `https://graph.microsoft.com/v1.0/me/drive/items/${this.fileId}/workbook/worksheets/${worksheetName}/tables/add`

      const tableResponse = await fetch(tableUrl, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          address: "A1:H1",
          hasHeaders: true,
          name: "ContactFormData",
        }),
      })

      return tableResponse.ok
    } catch (error) {
      console.error("Error creating Excel table:", error)
      return false
    }
  }
}

// Helper function to extract file ID from OneDrive URL
export function extractFileIdFromUrl(url: string): string {
  // Extract file ID from OneDrive sharing URL
  const match = url.match(/\/([A-Za-z0-9_-]+)\?/)
  return match ? match[1] : ""
}
