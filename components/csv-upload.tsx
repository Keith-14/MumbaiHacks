"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Upload, CheckCircle, AlertTriangle } from "lucide-react"

interface CsvUploadProps {
  onSuccess?: () => void
}

export function CsvUpload({ onSuccess }: CsvUploadProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [uploadStatus, setUploadStatus] = useState<{
    type: "idle" | "success" | "error"
    message?: string
    imported?: number
    total?: number
  }>({ type: "idle" })

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    const formData = new FormData()
    formData.append("file", file)

    try {
      const response = await fetch("/api/csv-upload", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (response.ok) {
        setUploadStatus({
          type: "success",
          message: `Successfully imported ${data.imported} transactions`,
          imported: data.imported,
          total: data.total,
        })
        onSuccess?.()
      } else {
        setUploadStatus({
          type: "error",
          message: data.error || "Failed to upload CSV",
        })
      }
    } catch (error) {
      console.error("[v0] CSV upload error:", error)
      setUploadStatus({
        type: "error",
        message: "Error uploading file",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <Button onClick={() => setIsOpen(!isOpen)} variant="outline" className="gap-2">
        <Upload className="h-4 w-4" />
        Upload CSV
      </Button>

      {isOpen && (
        <Card className="mt-4 border-accent/30 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-lg">Upload CSV/Excel</CardTitle>
            <CardDescription>Import transactions in bulk from a CSV file</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Instructions */}
            <Alert className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900">
              <AlertTriangle className="h-4 w-4 text-blue-600" />
              <AlertTitle>CSV Format</AlertTitle>
              <AlertDescription className="text-xs mt-2">
                Your CSV should have columns:{" "}
                <code className="bg-muted px-1 rounded">date, merchant, category, amount, type, description</code>
              </AlertDescription>
            </Alert>

            {/* File Input */}
            <div className="border-2 border-dashed border-muted rounded-lg p-6 text-center">
              <input
                type="file"
                accept=".csv,.xlsx"
                onChange={handleFileChange}
                disabled={isLoading}
                className="hidden"
                id="csv-input"
              />
              <label htmlFor="csv-input" className="cursor-pointer block">
                <div className="flex flex-col items-center gap-2">
                  <Upload className="h-8 w-8 text-muted-foreground" />
                  <p className="text-sm font-medium">Click to select or drag CSV file</p>
                  <p className="text-xs text-muted-foreground">Supports .csv and .xlsx files</p>
                </div>
              </label>
            </div>

            {/* Status Messages */}
            {uploadStatus.type === "success" && (
              <Alert className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertTitle>Success!</AlertTitle>
                <AlertDescription>
                  Imported {uploadStatus.imported} of {uploadStatus.total} transactions
                </AlertDescription>
              </Alert>
            )}

            {uploadStatus.type === "error" && (
              <Alert className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{uploadStatus.message}</AlertDescription>
              </Alert>
            )}

            <div className="flex gap-2 justify-end pt-2">
              <Button variant="outline" onClick={() => setIsOpen(false)}>
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
