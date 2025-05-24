import { type NextRequest, NextResponse } from "next/server"
import { GoogleSheetsIntegration } from "@/lib/google-sheets-integration"

interface ContactFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  service: string
  message: string
}

export async function POST(request: NextRequest) {
  try {
    const data: ContactFormData = await request.json()

    // Validate required fields
    if (!data.firstName || !data.lastName || !data.email || !data.message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Prepare data for Google Sheets
    const sheetData = {
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone || "",
      service: data.service || "",
      message: data.message,
      status: "New Lead",
      source: "Website Contact Form",
    }

    // Initialize Google Sheets integration
    const sheetsIntegration = new GoogleSheetsIntegration()

    // Add data to Google Sheets
    const success = await sheetsIntegration.addRowToSheet(sheetData)

    if (success) {
      return NextResponse.json(
        {
          success: true,
          message: "Contact form submitted successfully and saved to Google Sheets",
          data: sheetData,
        },
        { status: 200 },
      )
    } else {
      // Even if Google Sheets fails, we can still log the data
      console.log("Contact form submission (Google Sheets failed):", sheetData)

      return NextResponse.json(
        {
          success: true,
          message: "Contact form submitted successfully",
          data: sheetData,
        },
        { status: 200 },
      )
    }
  } catch (error) {
    console.error("Error processing contact form:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
