import { NextResponse } from "next/server"

export async function POST() {
  try {
    const testData = {
      timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      firstName: "Test",
      lastName: "User",
      email: "test@nexorallp.com",
      phone: "+91 9876543210",
      service: "Custom Software Development",
      message: "This is a test message to verify Google Sheets integration is working correctly.",
      status: "Test Lead",
      source: "API Test",
    }

    const webAppUrl = process.env.GOOGLE_APPS_SCRIPT_URL

    if (!webAppUrl) {
      return NextResponse.json(
        {
          success: false,
          error: "GOOGLE_APPS_SCRIPT_URL environment variable not set",
        },
        { status: 500 },
      )
    }

    console.log("Testing Google Sheets integration with URL:", webAppUrl)

    const response = await fetch(webAppUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(testData),
    })

    const result = await response.text()
    console.log("Google Sheets response:", result)

    if (response.ok) {
      return NextResponse.json({
        success: true,
        message: "Test data sent to Google Sheets successfully",
        data: testData,
        response: result,
      })
    } else {
      return NextResponse.json(
        {
          success: false,
          error: "Failed to send data to Google Sheets",
          response: result,
        },
        { status: 500 },
      )
    }
  } catch (error) {
    console.error("Error testing Google Sheets:", error)
    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
