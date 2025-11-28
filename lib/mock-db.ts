import type { Transaction, IncomeRecord } from "./types"

// Mock data storage - in production, replace with real database
let transactions: Transaction[] = [
  {
    id: "1",
    merchant: "Whole Foods Market",
    category: "Groceries",
    amount: -85.32,
    date: new Date("2024-01-15"),
    type: "expense",
  },
  {
    id: "2",
    merchant: "Client Project Payment",
    category: "Income",
    amount: 1800,
    date: new Date("2024-01-15"),
    type: "income",
  },
  {
    id: "3",
    merchant: "Spotify",
    category: "Entertainment",
    amount: -9.99,
    date: new Date("2024-01-14"),
    type: "expense",
  },
  {
    id: "4",
    merchant: "Uber",
    category: "Transport",
    amount: -34.5,
    date: new Date("2024-01-14"),
    type: "expense",
  },
  {
    id: "5",
    merchant: "Restaurant XYZ",
    category: "Dining",
    amount: -52.45,
    date: new Date("2024-01-13"),
    type: "expense",
  },
]

let incomeRecords: IncomeRecord[] = [
  {
    id: "1",
    source: "Freelance Work",
    amount: 2000,
    date: new Date("2024-01-01"),
    frequency: "monthly",
  },
  {
    id: "2",
    source: "Gig Work (DoorDash)",
    amount: 500,
    date: new Date("2024-01-10"),
    frequency: "weekly",
  },
]

export function addTransaction(transaction: Omit<Transaction, "id">) {
  const id = Math.random().toString(36).substr(2, 9)
  transactions.push({ ...transaction, id })
  return { ...transaction, id }
}

export function getTransactions(): Transaction[] {
  return [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function addIncomeRecord(record: Omit<IncomeRecord, "id">) {
  const id = Math.random().toString(36).substr(2, 9)
  incomeRecords.push({ ...record, id })
  return { ...record, id }
}

export function getIncomeRecords(): IncomeRecord[] {
  return [...incomeRecords]
}

export function clearAllData() {
  transactions = []
  incomeRecords = []
}
