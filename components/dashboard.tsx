"use client"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Brain, Bell } from "lucide-react"
import { WelcomeHeader } from "@/components/welcome-header"
import { IncomeSpendingOverview } from "@/components/income-spending-overview"
import { CashflowForecastWidget } from "@/components/cashflow-forecast-widget"
import { AIRecommendationsFeed } from "@/components/ai-recommendations-feed"
import { GoalsSavingsPanel } from "@/components/goals-savings-panel"
import { RecentTransactionsList } from "@/components/recent-transactions-list"
import { NotificationsAlerts } from "@/components/notifications-alerts"
import { QuickActionsBar } from "@/components/quick-actions-bar"
import { DataInputForm } from "@/components/data-input-form"
import { CsvUpload } from "@/components/csv-upload"

export function Dashboard() {
  const [refreshTrigger, setRefreshTrigger] = useState(0)

  const handleDataAdded = () => {
    setRefreshTrigger((prev) => prev + 1)
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold">FinanceAI Coach</h1>
            </div>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-accent/10 text-accent-foreground">
                Learning Mode Active
              </Badge>
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs">
                  3
                </Badge>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Header */}
        <WelcomeHeader />

        {/* Data Input Section */}
        <div className="mt-8 flex gap-3 flex-wrap">
          <DataInputForm onSuccess={handleDataAdded} />
          <CsvUpload onSuccess={handleDataAdded} />
        </div>

        {/* Main Dashboard Grid */}
        <div className="mt-8 space-y-8">
          {/* Top Row - Income & Spending + Forecast */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <IncomeSpendingOverview onDataRefresh={handleDataAdded} />
            </div>
            <div>
              <CashflowForecastWidget />
            </div>
          </div>

          {/* Middle Row - AI Recommendations */}
          <AIRecommendationsFeed />

          {/* Bottom Row - Goals, Transactions, Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <GoalsSavingsPanel />
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 gap-8">
                <RecentTransactionsList refreshTrigger={refreshTrigger} />
                <NotificationsAlerts />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Quick Actions Bar */}
      <QuickActionsBar />
    </div>
  )
}
