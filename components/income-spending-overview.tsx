"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { DollarSign } from "lucide-react"
import { useState, useEffect } from "react"
import type { FinancialSummary } from "@/lib/types"
import { Skeleton } from "@/components/ui/skeleton"

const COLORS = ["#10b981", "#a7f3d0", "#6ee7b7", "#d1fae5", "#ecfdf5", "#f0fdf4"]

export function IncomeSpendingOverview({ onDataRefresh }: { onDataRefresh?: () => void }) {
  const [data, setData] = useState<FinancialSummary | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const fetchData = async () => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/transactions/summary")
      if (response.ok) {
        const summary = await response.json()
        setData(summary)
      }
    } catch (error) {
      console.error("[v0] Failed to fetch summary:", error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  // Convert category data to chart format
  const categoryData = data ? Object.entries(data.spendingByCategory).map(([name, value]) => ({ name, value })) : []

  if (isLoading) {
    return (
      <Card>
        <CardHeader className="border-b">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-accent" />
            Income & Spending
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    )
  }

  if (!data) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Income & Spending</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">No data available. Add transactions to see charts.</p>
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
              <DollarSign className="h-5 w-5 text-accent" />
              Income & Spending
            </CardTitle>
            <CardDescription>Monthly trends and category breakdown</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Tabs defaultValue="trends" className="w-full">
          <TabsList className="w-full rounded-none border-b justify-start px-6 h-12 bg-transparent">
            <TabsTrigger
              value="trends"
              className="rounded-none border-b-2 border-b-transparent data-[state=active]:border-b-accent"
            >
              Trends
            </TabsTrigger>
            <TabsTrigger
              value="categories"
              className="rounded-none border-b-2 border-b-transparent data-[state=active]:border-b-accent"
            >
              Categories
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="p-6">
            <div className="space-y-4">
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={data.monthlyTrends} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => `$${(value as number).toLocaleString()}`}
                    contentStyle={{ backgroundColor: "var(--background)", border: "1px solid var(--border)" }}
                  />
                  <Legend />
                  <Bar dataKey="income" fill="#059669" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="spending" fill="#6b7280" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="savings" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Total Income</p>
                  <p className="text-2xl font-bold">
                    ${data.totalIncome.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Total Spending</p>
                  <p className="text-2xl font-bold">
                    ${data.totalSpending.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-1">Total Savings</p>
                  <p className="text-2xl font-bold text-accent">
                    ${data.totalSavings.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="categories" className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Pie Chart */}
              <div className="flex items-center justify-center">
                {categoryData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `$${(value as number).toLocaleString()}`} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <p className="text-sm text-muted-foreground">No spending data</p>
                )}
              </div>

              {/* Category Breakdown */}
              <div className="space-y-3">
                {categoryData.length > 0 ? (
                  categoryData.map((category, index) => {
                    const percentage = (category.value / data.totalSpending) * 100
                    return (
                      <div key={category.name} className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: COLORS[index % COLORS.length] }}
                            ></div>
                            <span className="text-sm font-medium">{category.name}</span>
                          </div>
                          <span className="text-sm font-bold">${category.value.toLocaleString()}</span>
                        </div>
                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                          <div
                            className="h-full bg-accent rounded-full transition-all"
                            style={{ width: `${percentage * 2}%` }}
                          />
                        </div>
                        <div className="text-xs text-muted-foreground text-right">
                          {percentage.toFixed(1)}% of total
                        </div>
                      </div>
                    )
                  })
                ) : (
                  <p className="text-sm text-muted-foreground">No category data</p>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
