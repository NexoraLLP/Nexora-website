import { NextResponse } from "next/server"
import { GoogleSheetsIntegration } from "@/lib/google-sheets-integration"

export async function POST() {
  try {
    const sheets = new GoogleSheetsIntegration()
    const success = await sheets.setupSheetHeaders()

    if (success) {
      return NextResponse.json({
        success: true,
        message: "Google Sheets headers set up successfully",
        spreadsheetId: "1g9COUVaT_9fbe8sll9QnRkxy-73RtwVkVY7l5gpOONg",
      })
    } else {
      return NextResponse.json({ error: "Failed to set up Google Sheets headers" }, { status: 500 })
    }
  } catch (error) {
    console.error("Error setting up Google Sheets:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
