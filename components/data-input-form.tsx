"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus } from "lucide-react"

interface DataInputFormProps {
  onSuccess?: () => void
}

const CATEGORIES = ["Groceries", "Transport", "Entertainment", "Dining", "Utilities", "Housing", "Other"]

export function DataInputForm({ onSuccess }: DataInputFormProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    merchant: "",
    category: "Other",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    type: "expense" as "expense" | "income",
    description: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          amount:
            formData.type === "income"
              ? Math.abs(Number.parseFloat(formData.amount))
              : -Math.abs(Number.parseFloat(formData.amount)),
        }),
      })

      if (response.ok) {
        setFormData({
          merchant: "",
          category: "Other",
          amount: "",
          date: new Date().toISOString().split("T")[0],
          type: "expense",
          description: "",
        })
        setIsOpen(false)
        onSuccess?.()
      }
    } catch (error) {
      console.error("[v0] Form submission error:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <Button onClick={() => setIsOpen(!isOpen)} variant="outline" className="gap-2">
        <Plus className="h-4 w-4" />
        Add Transaction
      </Button>

      {isOpen && (
        <Card className="mt-4 border-accent/30 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-lg">Quick Entry</CardTitle>
            <CardDescription>Add a transaction manually</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Type */}
                <div>
                  <Label htmlFor="type" className="text-sm">
                    Type
                  </Label>
                  <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v as any })}>
                    <SelectTrigger id="type" className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="expense">Expense</SelectItem>
                      <SelectItem value="income">Income</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Category */}
                <div>
                  <Label htmlFor="category" className="text-sm">
                    Category
                  </Label>
                  <Select value={formData.category} onValueChange={(v) => setFormData({ ...formData, category: v })}>
                    <SelectTrigger id="category" className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Amount */}
                <div>
                  <Label htmlFor="amount" className="text-sm">
                    Amount
                  </Label>
                  <Input
                    id="amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={formData.amount}
                    onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                    className="mt-1.5"
                    required
                  />
                </div>

                {/* Date */}
                <div>
                  <Label htmlFor="date" className="text-sm">
                    Date
                  </Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="mt-1.5"
                    required
                  />
                </div>

                {/* Merchant */}
                <div className="sm:col-span-2">
                  <Label htmlFor="merchant" className="text-sm">
                    Merchant / Description
                  </Label>
                  <Input
                    id="merchant"
                    placeholder="Where did you spend/earn?"
                    value={formData.merchant}
                    onChange={(e) => setFormData({ ...formData, merchant: e.target.value })}
                    className="mt-1.5"
                    required
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)} disabled={isLoading}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "Adding..." : "Add Transaction"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
