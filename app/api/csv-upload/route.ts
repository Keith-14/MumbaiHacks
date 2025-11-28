import { addTransaction } from "@/lib/mock-db"
import type { CsvRow, Transaction } from "@/lib/types"
import { type NextRequest, NextResponse } from "next/server"

function parseCsvContent(content: string): CsvRow[] {
  const lines = content.split("\n").filter((line) => line.trim())
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase())

  return lines.slice(1).map((line) => {
    const values = line.split(",").map((v) => v.trim())
    const row: any = {}
    headers.forEach((header, idx) => {
      row[header] = values[idx]
    })
    return row as CsvRow
  })
}

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get("file") as File

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 })
    }

    const content = await file.text()
    const rows = parseCsvContent(content)

    const results = rows.map((row) => {
      try {
        const transaction: Omit<Transaction, "id"> = {
          merchant: row.merchant || "Unknown",
          category: row.category || "Other",
          amount: Number.parseFloat(row.amount) || 0,
          date: new Date(row.date),
          type: row.type === "income" ? "income" : "expense",
          description: row.description,
        }
        return addTransaction(transaction)
      } catch (err) {
        console.error("[v0] CSV row error:", err, row)
        return null
      }
    })

    const successCount = results.filter((r) => r !== null).length
    return NextResponse.json(
      {
        success: true,
        imported: successCount,
        total: rows.length,
        results,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("[v0] CSV upload error:", error)
    return NextResponse.json({ error: "Failed to process CSV" }, { status: 400 })
  }
}
