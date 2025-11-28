"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CreditCard, Search, Download, MoreVertical } from "lucide-react"
import { useState, useEffect } from "react"
import type { Transaction } from "@/lib/types"
import { Skeleton } from "@/components/ui/skeleton"

interface RecentTransactionsListProps {
  refreshTrigger?: number
}

export function RecentTransactionsList({ refreshTrigger }: RecentTransactionsListProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")

  const fetchTransactions = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/transactions")
      if (response.ok) {
        const data = await response.json()
        setTransactions(data)
      }
    } catch (error) {
      console.error("[v0] Failed to fetch transactions:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchTransactions()
  }, [refreshTrigger])

  const categoryIcons: Record<string, string> = {
    Groceries: "🛒",
    Transport: "🚗",
    Entertainment: "🎵",
    Dining: "🍽️",
    Utilities: "⚡",
    Housing: "🏠",
    Income: "💰",
    Other: "💸",
  }

  const filteredTransactions = transactions.filter(
    (tx) =>
      tx.merchant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (isLoading) {
    return (
      <Card>
        <CardHeader className="border-b">
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-accent" />
            Recent Transactions
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <Skeleton className="h-96 w-full" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-accent" />
              Recent Transactions
            </CardTitle>
            <CardDescription>{transactions.length} total transactions</CardDescription>
          </div>
          <Button size="sm" variant="outline" className="gap-1 bg-transparent">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {/* Search Bar */}
        <div className="p-6 border-b">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-0">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((tx, idx) => (
              <div
                key={tx.id}
                className={`px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors ${idx !== filteredTransactions.length - 1 ? "border-b" : ""}`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl">{categoryIcons[tx.category] || "💸"}</span>
                  <div>
                    <p className="font-medium text-foreground">{tx.merchant}</p>
                    <p className="text-sm text-muted-foreground">{tx.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`font-semibold ${tx.type === "income" ? "text-accent" : "text-foreground"}`}>
                      {tx.type === "income" ? "+" : ""}${Math.abs(tx.amount).toFixed(2)}
                    </p>
                    <p className="text-xs text-muted-foreground">{new Date(tx.date).toLocaleDateString()}</p>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="px-6 py-12 text-center">
              <p className="text-sm text-muted-foreground">No transactions found</p>
            </div>
          )}
        </div>

        {transactions.length > 0 && (
          <div className="p-6 border-t bg-muted/30">
            <Button variant="outline" className="w-full bg-transparent">
              View All Transactions →
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
