"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import {
  TrendingUp,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChartIcon,
  Activity,
  DollarSign,
  Target,
  AlertCircle,
} from "lucide-react"

const spendingData = [
  { month: "Jan", spending: 2800, income: 3200, savings: 400 },
  { month: "Feb", spending: 3100, income: 2900, savings: -200 },
  { month: "Mar", spending: 2650, income: 4100, savings: 1450 },
  { month: "Apr", spending: 2900, income: 3800, savings: 900 },
  { month: "May", spending: 3200, income: 4230, savings: 1030 },
  { month: "Jun", spending: 2750, income: 3600, savings: 850 },
]

const categoryData = [
  { name: "Housing", value: 1200, color: "#0ea5e9" },
  { name: "Food", value: 450, color: "#10b981" },
  { name: "Transportation", value: 320, color: "#f59e0b" },
  { name: "Entertainment", value: 280, color: "#ef4444" },
  { name: "Utilities", value: 180, color: "#8b5cf6" },
  { name: "Other", value: 270, color: "#6b7280" },
]

const incomeVariabilityData = [
  { week: "W1", income: 850, average: 750 },
  { week: "W2", income: 920, average: 750 },
  { week: "W3", income: 680, average: 750 },
  { week: "W4", income: 780, average: 750 },
  { week: "W5", income: 1100, average: 750 },
  { week: "W6", income: 650, average: 750 },
  { week: "W7", income: 890, average: 750 },
  { week: "W8", income: 720, average: 750 },
]

const financialHealthMetrics = [
  { metric: "Debt-to-Income Ratio", current: 28, target: 30, status: "good" },
  { metric: "Emergency Fund Months", current: 2.1, target: 3, status: "warning" },
  { metric: "Savings Rate", current: 24, target: 20, status: "excellent" },
  { metric: "Credit Utilization", current: 15, target: 30, status: "good" },
]

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("6months")
  const [selectedCategory, setSelectedCategory] = useState("all")

  return (
    <div className="space-y-8">
      {/* Header with Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold">Financial Analytics</h2>
          <p className="text-muted-foreground">Deep insights into your financial patterns and trends</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Calendar className="h-4 w-4 mr-2" />
            {timeRange === "6months" ? "Last 6 Months" : "Custom Range"}
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Financial Health Score */}
      <Card className="border-accent/20 bg-gradient-to-r from-accent/5 to-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-accent" />
            <span>Financial Health Score</span>
          </CardTitle>
          <CardDescription>Overall assessment based on multiple financial indicators</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-4xl font-bold text-accent">8.2</div>
              <div className="text-sm text-muted-foreground">out of 10</div>
            </div>
            <div className="text-right">
              <Badge variant="secondary" className="bg-accent/10 text-accent">
                Excellent
              </Badge>
              <div className="text-sm text-muted-foreground mt-1">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +0.3 this month
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {financialHealthMetrics.map((metric, index) => (
              <div key={index} className="text-center p-3 bg-card rounded-lg border">
                <div className="text-sm font-medium mb-1">{metric.metric}</div>
                <div className="text-lg font-bold">
                  {metric.current}
                  {metric.metric.includes("Ratio") ||
                  metric.metric.includes("Rate") ||
                  metric.metric.includes("Utilization")
                    ? "%"
                    : ""}
                </div>
                <div className="text-xs text-muted-foreground">
                  Target: {metric.target}
                  {metric.metric.includes("Ratio") ||
                  metric.metric.includes("Rate") ||
                  metric.metric.includes("Utilization")
                    ? "%"
                    : ""}
                </div>
                <Badge
                  variant={
                    metric.status === "excellent" ? "default" : metric.status === "good" ? "secondary" : "destructive"
                  }
                  className="mt-1 text-xs"
                >
                  {metric.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Main Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Income vs Spending Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Income vs Spending Trends</span>
            </CardTitle>
            <CardDescription>Monthly comparison with savings calculation</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={spendingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value, name) => [`$${value}`, name]} />
                <Area type="monotone" dataKey="income" stackId="1" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                <Area
                  type="monotone"
                  dataKey="spending"
                  stackId="2"
                  stroke="#ef4444"
                  fill="#ef4444"
                  fillOpacity={0.6}
                />
                <Line type="monotone" dataKey="savings" stroke="#0ea5e9" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex justify-between items-center mt-4 text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span>Income</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span>Spending</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span>Net Savings</span>
                </div>
              </div>
              <div className="text-muted-foreground">Average savings: $738/month</div>
            </div>
          </CardContent>
        </Card>

        {/* Spending Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <PieChartIcon className="h-5 w-5" />
              <span>Spending by Category</span>
            </CardTitle>
            <CardDescription>Current month breakdown with comparisons</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`$${value}`, "Amount"]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {categoryData.map((category, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }}></div>
                    <span>{category.name}</span>
                  </div>
                  <span className="font-medium">${category.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Income Variability Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Activity className="h-5 w-5" />
            <span>Income Variability Analysis</span>
          </CardTitle>
          <CardDescription>Weekly income patterns with volatility insights for gig workers</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={incomeVariabilityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip
                    formatter={(value, name) => [`$${value}`, name === "income" ? "Actual Income" : "Average"]}
                  />
                  <Line type="monotone" dataKey="income" stroke="#0ea5e9" strokeWidth={3} />
                  <Line type="monotone" dataKey="average" stroke="#6b7280" strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-accent/10 rounded-lg">
                <div className="text-sm font-medium text-accent mb-1">Volatility Score</div>
                <div className="text-2xl font-bold">35%</div>
                <div className="text-xs text-muted-foreground">Higher than average</div>
              </div>
              <div className="p-4 bg-card border rounded-lg">
                <div className="text-sm font-medium mb-1">Recommended Buffer</div>
                <div className="text-xl font-bold">$450</div>
                <div className="text-xs text-muted-foreground">For income smoothing</div>
              </div>
              <div className="p-4 bg-card border rounded-lg">
                <div className="text-sm font-medium mb-1">Best Earning Days</div>
                <div className="text-sm">Tue, Wed, Fri</div>
                <div className="text-xs text-muted-foreground">Based on 3-month pattern</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Predictive Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Goal Progress Analytics</span>
            </CardTitle>
            <CardDescription>Projected completion dates and optimization suggestions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Emergency Fund</span>
                <Badge variant="secondary">On Track</Badge>
              </div>
              <Progress value={70} className="h-2" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>$2,100 / $3,000</span>
                <span>Est. completion: 3 months</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Debt Payoff</span>
                <Badge variant="outline">Ahead of Schedule</Badge>
              </div>
              <Progress value={62} className="h-2" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>$760 / $2,000 remaining</span>
                <span>Est. completion: 4 months</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">House Down Payment</span>
                <Badge variant="destructive">Behind Schedule</Badge>
              </div>
              <Progress value={26} className="h-2" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>$5,200 / $20,000</span>
                <span>Est. completion: 18 months</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5" />
              <span>Risk Analysis</span>
            </CardTitle>
            <CardDescription>Potential financial risks and mitigation strategies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <div className="font-medium text-yellow-800 dark:text-yellow-200">Income Volatility Risk</div>
                  <div className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                    35% income variation could impact goal achievement. Consider building a larger buffer.
                  </div>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    View Recommendations
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950/20">
              <div className="flex items-start space-x-3">
                <DollarSign className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-blue-800 dark:text-blue-200">Opportunity Identified</div>
                  <div className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Your savings rate could increase by 8% with subscription optimization.
                  </div>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Optimize Now
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950/20">
              <div className="flex items-start space-x-3">
                <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <div className="font-medium text-green-800 dark:text-green-200">Positive Trend</div>
                  <div className="text-sm text-green-700 dark:text-green-300 mt-1">
                    Debt reduction is 15% faster than projected. Great progress!
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
