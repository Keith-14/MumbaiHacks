import { addIncomeRecord, getIncomeRecords } from "@/lib/mock-db"
import type { IncomeRecord } from "@/lib/types"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const records = getIncomeRecords()
    return NextResponse.json(records)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch income records" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const record: Omit<IncomeRecord, "id"> = {
      source: body.source,
      amount: body.amount,
      date: new Date(body.date),
      frequency: body.frequency,
    }
    const newRecord = addIncomeRecord(record)
    return NextResponse.json(newRecord, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create income record" }, { status: 400 })
  }
}
