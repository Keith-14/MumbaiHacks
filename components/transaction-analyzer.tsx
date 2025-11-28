"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts"
import { TrendingUp, TrendingDown, ShoppingCart, Car, Home, Utensils, Gamepad2, Heart, Download } from "lucide-react"

interface Transaction {
  id: string
  date: string
  description: string
  amount: number
  category: string
  account: string
  type: "income" | "expense"
}

interface CategorySpending {
  category: string
  amount: number
  percentage: number
  trend: number
  icon: any
  color: string
}

export function TransactionAnalyzer() {
  const [selectedPeriod, setSelectedPeriod] = useState("30")

  const transactions: Transaction[] = [
    {
      id: "1",
      date: "2024-01-15",
      description: "Grocery Store",
      amount: -85.32,
      category: "Food & Dining",
      account: "Main Checking",
      type: "expense",
    },
    {
      id: "2",
      date: "2024-01-14",
      description: "Gas Station",
      amount: -45.2,
      category: "Transportation",
      account: "Main Checking",
      type: "expense",
    },
    {
      id: "3",
      date: "2024-01-14",
      description: "Freelance Payment",
      amount: 1200.0,
      category: "Income",
      account: "Main Checking",
      type: "income",
    },
    {
      id: "4",
      date: "2024-01-13",
      description: "Netflix",
      amount: -15.99,
      category: "Entertainment",
      account: "Freedom Credit Card",
      type: "expense",
    },
    {
      id: "5",
      date: "2024-01-12",
      description: "Coffee Shop",
      amount: -4.5,
      category: "Food & Dining",
      account: "Main Checking",
      type: "expense",
    },
    {
      id: "6",
      date: "2024-01-11",
      description: "Rent Payment",
      amount: -1200.0,
      category: "Housing",
      account: "Main Checking",
      type: "expense",
    },
    {
      id: "7",
      date: "2024-01-10",
      description: "Uber Ride",
      amount: -18.75,
      category: "Transportation",
      account: "Freedom Credit Card",
      type: "expense",
    },
    {
      id: "8",
      date: "2024-01-09",
      description: "Amazon Purchase",
      amount: -67.89,
      category: "Shopping",
      account: "Freedom Credit Card",
      type: "expense",
    },
  ]

  const categorySpending: CategorySpending[] = [
    { category: "Housing", amount: 1200, percentage: 35, trend: 0, icon: Home, color: "#164e63" },
    { category: "Food & Dining", amount: 450, percentage: 13, trend: 8, icon: Utensils, color: "#10b981" },
    { category: "Transportation", amount: 320, percentage: 9, trend: -5, icon: Car, color: "#059669" },
    { category: "Shopping", amount: 280, percentage: 8, trend: 15, icon: ShoppingCart, color: "#64d2a2" },
    { category: "Entertainment", amount: 150, percentage: 4, trend: -2, icon: Gamepad2, color: "#a7f3d0" },
    { category: "Healthcare", amount: 120, percentage: 3, trend: 0, icon: Heart, color: "#d1fae5" },
  ]

  const monthlySpending = [
    { month: "Oct", amount: 3200 },
    { month: "Nov", amount: 3450 },
    { month: "Dec", amount: 3800 },
    { month: "Jan", amount: 3520 },
  ]

  const incomeVsExpenses = [
    { month: "Oct", income: 4200, expenses: 3200 },
    { month: "Nov", income: 3800, expenses: 3450 },
    { month: "Dec", income: 4500, expenses: 3800 },
    { month: "Jan", income: 4230, expenses: 3520 },
  ]

  const getCategoryIcon = (category: string) => {
    const categoryData = categorySpending.find((c) => c.category === category)
    if (categoryData) {
      const Icon = categoryData.icon
      return <Icon className="h-4 w-4" />
    }
    return <ShoppingCart className="h-4 w-4" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Transaction Analysis</h2>
          <p className="text-muted-foreground">
            AI-powered insights into your spending patterns and financial behavior
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 3 months</SelectItem>
              <SelectItem value="365">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="categories">Categories</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$3,520</div>
                <p className="text-xs text-muted-foreground flex items-center">
                  <TrendingDown className="h-3 w-3 mr-1 text-accent" />
                  -7% from last month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Avg. Daily Spend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$117</div>
                <p className="text-xs text-muted-foreground">Based on 30 days</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Largest Purchase</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$1,200</div>
                <p className="text-xs text-muted-foreground">Rent Payment</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Transactions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">127</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Income vs Expenses</CardTitle>
                <CardDescription>Monthly comparison over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={incomeVsExpenses}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="income" fill="#10b981" name="Income" />
                    <Bar dataKey="expenses" fill="#164e63" name="Expenses" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
                <CardDescription>Where your money goes</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categorySpending}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="amount"
                      label={({ category, percentage }) => `${category} ${percentage}%`}
                    >
                      {categorySpending.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="categories" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categorySpending.map((category) => {
              const Icon = category.icon
              return (
                <Card key={category.category}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ backgroundColor: `${category.color}20` }}
                        >
                          <Icon className="h-5 w-5" style={{ color: category.color }} />
                        </div>
                        <div>
                          <h3 className="font-semibold">{category.category}</h3>
                          <p className="text-sm text-muted-foreground">{category.percentage}% of spending</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold">${category.amount.toLocaleString()}</div>
                        {category.trend !== 0 && (
                          <div
                            className={`text-xs flex items-center ${category.trend > 0 ? "text-destructive" : "text-accent"}`}
                          >
                            {category.trend > 0 ? (
                              <TrendingUp className="h-3 w-3 mr-1" />
                            ) : (
                              <TrendingDown className="h-3 w-3 mr-1" />
                            )}
                            {Math.abs(category.trend)}%
                          </div>
                        )}
                      </div>
                    </div>
                    <Progress value={category.percentage} className="h-2" />
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Spending Trends</CardTitle>
              <CardDescription>Monthly spending patterns over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={monthlySpending}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>All your financial activity in one place</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {transactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                        {getCategoryIcon(transaction.category)}
                      </div>
                      <div>
                        <h4 className="font-medium">{transaction.description}</h4>
                        <p className="text-sm text-muted-foreground">
                          {transaction.category} • {transaction.account}
                        </p>
                        <p className="text-xs text-muted-foreground">{transaction.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-lg font-semibold ${transaction.amount < 0 ? "text-destructive" : "text-accent"}`}
                      >
                        {transaction.amount < 0 ? "-" : "+"}${Math.abs(transaction.amount).toFixed(2)}
                      </div>
                      <Badge variant={transaction.type === "income" ? "default" : "secondary"}>
                        {transaction.type}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
