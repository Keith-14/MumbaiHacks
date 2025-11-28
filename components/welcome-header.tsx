"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Sparkles, TrendingUp, AlertCircle } from "lucide-react"
import { useState, useEffect } from "react"
import type { FinancialSummary } from "@/lib/types"
import { Skeleton } from "@/components/ui/skeleton"

interface WelcomeHeaderProps {
  userName?: string
}

export function WelcomeHeader({ userName = "Coach" }: WelcomeHeaderProps) {
  const [data, setData] = useState<FinancialSummary | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api/transactions/summary")
        if (response.ok) {
          const summary = await response.json()
          setData(summary)
        }
      } catch (error) {
        console.error("[v0] Failed to fetch welcome data:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchData()
  }, [])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-8 w-32" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      </div>
    )
  }

  const financialScore = data ? Math.min((data.totalSavings / (data.totalIncome || 1)) * 10, 10) : 0

  return (
    <div className="space-y-6">
      {/* Main Welcome Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-balance">Good morning, {userName}!</h1>
          <p className="text-lg text-muted-foreground mt-2">
            Your AI coach is actively monitoring your finances.{" "}
            {data?.totalSavings > 0 ? "You're doing great!" : "Keep tracking to see insights."}
          </p>
        </div>
        <Badge className="bg-accent/10 text-accent border-accent/30 h-fit">
          <Sparkles className="h-3 w-3 mr-1.5" />
          Real-time Data
        </Badge>
      </div>

      {/* Key Metrics - Enhanced with Real Data */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Income Card */}
        <Card className="hover:shadow-lg transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Total Income</span>
              <TrendingUp className="h-4 w-4 text-accent" />
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold">
                ${(data?.totalIncome || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
              <div className="flex items-center gap-1 text-sm">
                <span className="text-accent font-semibold">{data?.monthlyTrends.length || 0} months</span>
                <span className="text-muted-foreground">tracked</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Score */}
        <Card className="hover:shadow-lg transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Financial Score</span>
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <span className="text-xs font-bold text-primary">{financialScore.toFixed(1)}</span>
              </div>
            </div>
            <div className="space-y-2">
              <Progress value={financialScore * 10} className="h-2" />
              <p className="text-sm text-accent font-medium">
                {financialScore >= 7 ? "Excellent" : financialScore >= 5 ? "Good" : "Keep improving"}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Total Spending */}
        <Card className="hover:shadow-lg transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Total Spending</span>
              <Badge variant="secondary" className="text-xs">
                Tracked
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold">
                ${(data?.totalSpending || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </div>
              <p className="text-xs text-muted-foreground">Avg ${(data?.averageDailySpend || 0).toFixed(0)}/day</p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Status */}
        <Card className="bg-primary/5 hover:shadow-lg transition-all duration-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-medium text-muted-foreground">Savings</span>
              <AlertCircle className="h-4 w-4 text-primary" />
            </div>
            <div className="space-y-3">
              <p className="text-2xl font-bold text-accent">
                ${(data?.totalSavings || 0).toLocaleString(undefined, { maximumFractionDigits: 0 })}
              </p>
              <Button size="sm" className="w-full bg-primary hover:bg-primary/90 text-xs h-8">
                View Details
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
