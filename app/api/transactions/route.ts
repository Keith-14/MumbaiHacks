import { addTransaction, getTransactions } from "@/lib/mock-db"
import type { Transaction } from "@/lib/types"
import { type NextRequest, NextResponse } from "next/server"

export async function GET() {
  try {
    const transactions = getTransactions()
    return NextResponse.json(transactions)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch transactions" }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const transaction: Omit<Transaction, "id"> = {
      merchant: body.merchant,
      category: body.category,
      amount: body.amount,
      date: new Date(body.date),
      type: body.type,
      description: body.description,
    }
    const newTransaction = addTransaction(transaction)
    return NextResponse.json(newTransaction, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create transaction" }, { status: 400 })
  }
}
