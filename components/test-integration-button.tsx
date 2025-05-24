"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { FileSpreadsheet, Loader2 } from "lucide-react"

export function TestIntegrationButton() {
  const [testing, setTesting] = useState(false)
  const { toast } = useToast()

  const testIntegration = async () => {
    setTesting(true)
    try {
      const response = await fetch("/api/test-sheets", {
        method: "POST",
      })

      const result = await response.json()

      if (result.success) {
        toast({
          title: "✅ Integration Test Successful!",
          description: "Test data has been successfully sent to your Google Sheets.",
        })
      } else {
        toast({
          title: "❌ Integration Test Failed",
          description: result.error || "Failed to send test data to Google Sheets.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "❌ Test Error",
        description: "An error occurred while testing the integration.",
        variant: "destructive",
      })
    } finally {
      setTesting(false)
    }
  }

  return (
    <Button onClick={testIntegration} disabled={testing} variant="outline" className="w-full">
      {testing ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Testing Integration...
        </>
      ) : (
        <>
          <FileSpreadsheet className="mr-2 h-4 w-4" />
          Test Google Sheets Integration
        </>
      )}
    </Button>
  )
}
