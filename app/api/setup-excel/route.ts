import { NextResponse } from "next/server"
import { ExcelIntegration, extractFileIdFromUrl } from "@/lib/excel-integration"

export async function POST() {
  try {
    // Your OneDrive Excel file URL
    const excelUrl = "https://1drv.ms/x/c/997462622abd74a2/EUbMjS6cbFFGuI0FpF_cDMsBiC89hRzKVgqiC8KQy9qItw"
    const fileId = extractFileIdFromUrl(excelUrl)

    if (!fileId) {
      return NextResponse.json({ error: "Invalid Excel file URL" }, { status: 400 })
    }

    const excel = new ExcelIntegration(fileId)
    const success = await excel.createExcelTable()

    if (success) {
      return NextResponse.json({
        success: true,
        message: "Excel table created successfully",
        fileId,
      })
    } else {
      return NextResponse.json({ error: "Failed to create Excel table" }, { status: 500 })
    }
  } catch (error) {
    console.error("Error setting up Excel:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
