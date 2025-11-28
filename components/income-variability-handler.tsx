"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  AlertTriangle,
  CheckCircle,
  Target,
  Zap,
  PiggyBank,
  Activity,
  Settings,
  Brain,
  Shield,
} from "lucide-react"

const incomeHistory = [
  { month: "Jul", income: 3200, average: 3500, buffer: 800, smoothed: 3400 },
  { month: "Aug", income: 4100, average: 3500, buffer: 1200, smoothed: 3600 },
  { month: "Sep", income: 2800, average: 3500, buffer: 900, smoothed: 3300 },
  { month: "Oct", income: 3900, average: 3500, buffer: 1100, smoothed: 3500 },
  { month: "Nov", income: 2600, average: 3500, buffer: 700, smoothed: 3200 },
  { month: "Dec", income: 4500, average: 3500, buffer: 1400, smoothed: 3700 },
  { month: "Jan", income: 4230, average: 3500, buffer: 1300, smoothed: 3650 },
]

const weeklyIncomeData = [
  { week: "W1", actual: 850, predicted: 800, volatility: 15 },
  { week: "W2", actual: 920, predicted: 850, volatility: 12 },
  { week: "W3", actual: 680, predicted: 750, volatility: 25 },
  { week: "W4", actual: 780, predicted: 800, volatility: 18 },
  { week: "W5", actual: 1100, predicted: 900, volatility: 30 },
  { week: "W6", actual: 650, predicted: 700, volatility: 22 },
  { week: "W7", actual: 890, predicted: 850, volatility: 16 },
  { week: "W8", actual: 720, predicted: 750, volatility: 20 },
]

const cashFlowScenarios = [
  { scenario: "Conservative", monthlyIncome: 2800, bufferNeeded: 1200, riskLevel: "Low" },
  { scenario: "Realistic", monthlyIncome: 3500, bufferNeeded: 900, riskLevel: "Medium" },
  { scenario: "Optimistic", monthlyIncome: 4200, bufferNeeded: 600, riskLevel: "High" },
]

export function IncomeVariabilityHandler() {
  const [selectedScenario, setSelectedScenario] = useState("Realistic")
  const [bufferTarget, setBufferTarget] = useState("900")
  const [autoSavePercentage, setAutoSavePercentage] = useState("40")
  const [incomeThreshold, setIncomeThreshold] = useState("4000")

  const currentVolatility = 35
  const bufferHealth = 78
  const smoothingEffectiveness = 85

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold">Income Variability Management</h2>
          <p className="text-muted-foreground">Smart tools and strategies for managing irregular income patterns</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-accent/10 text-accent">
            <Activity className="h-3 w-3 mr-1" />
            35% Volatility
          </Badge>
          <Badge variant="secondary">Gig Worker Optimized</Badge>
        </div>
      </div>

      {/* Income Volatility Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Income Volatility</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentVolatility}%</div>
            <p className="text-xs text-muted-foreground">
              <TrendingDown className="inline h-3 w-3 mr-1 text-accent" />
              -5% from last quarter
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Buffer Health</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{bufferHealth}%</div>
            <Progress value={bufferHealth} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">Strong protection level</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Smoothing Effect</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{smoothingEffectiveness}%</div>
            <p className="text-xs text-muted-foreground">
              <CheckCircle className="inline h-3 w-3 mr-1 text-accent" />
              Highly effective
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Action</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold">Save $450</div>
            <p className="text-xs text-muted-foreground">From this month's surplus</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="smoothing" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="smoothing">Income Smoothing</TabsTrigger>
          <TabsTrigger value="forecasting">Cash Flow Forecast</TabsTrigger>
          <TabsTrigger value="automation">Smart Automation</TabsTrigger>
          <TabsTrigger value="strategies">Gig Strategies</TabsTrigger>
        </TabsList>

        <TabsContent value="smoothing" className="space-y-6">
          {/* Income Smoothing Chart */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Income Smoothing Analysis</span>
              </CardTitle>
              <CardDescription>
                How buffer management creates stable monthly income from variable earnings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <AreaChart data={incomeHistory}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip
                    formatter={(value, name) => [
                      `$${value}`,
                      name === "income"
                        ? "Actual Income"
                        : name === "smoothed"
                          ? "Smoothed Income"
                          : name === "buffer"
                            ? "Buffer Amount"
                            : "Average",
                    ]}
                  />
                  <Area
                    type="monotone"
                    dataKey="income"
                    stackId="1"
                    stroke="#ef4444"
                    fill="#ef4444"
                    fillOpacity={0.3}
                  />
                  <Area
                    type="monotone"
                    dataKey="smoothed"
                    stackId="2"
                    stroke="#10b981"
                    fill="#10b981"
                    fillOpacity={0.6}
                  />
                  <Line type="monotone" dataKey="average" stroke="#6b7280" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex justify-between items-center mt-4 text-sm">
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <span>Actual Income</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span>Smoothed Income</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                    <span>Target Average</span>
                  </div>
                </div>
                <div className="text-muted-foreground">Volatility reduced by 65%</div>
              </div>
            </CardContent>
          </Card>

          {/* Buffer Management */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PiggyBank className="h-5 w-5" />
                  <span>Buffer Management</span>
                </CardTitle>
                <CardDescription>Optimize your income smoothing buffer</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="buffer-target">Target Buffer Amount</Label>
                  <div className="flex space-x-2">
                    <Input
                      id="buffer-target"
                      value={bufferTarget}
                      onChange={(e) => setBufferTarget(e.target.value)}
                      placeholder="900"
                    />
                    <Button variant="outline">Update</Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Recommended: $900 (covers 25% income drop for 3 months)
                  </p>
                </div>

                <div className="p-4 bg-accent/10 rounded-lg">
                  <h4 className="font-semibold text-accent mb-2">Current Buffer Status</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Current Amount</span>
                      <span className="font-medium">$1,300</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Target Amount</span>
                      <span className="font-medium">$900</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Excess Available</span>
                      <span className="font-medium text-accent">$400</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90">
                  <Target className="h-4 w-4 mr-2" />
                  Optimize Buffer Allocation
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" />
                  <span>AI Recommendations</span>
                </CardTitle>
                <CardDescription>Personalized strategies for your income pattern</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 border rounded-lg bg-green-50 dark:bg-green-950/20">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-green-800 dark:text-green-200">Optimal Buffer Reached</div>
                      <div className="text-sm text-green-700 dark:text-green-300 mt-1">
                        Your buffer can handle a 40% income drop for 3 months. Consider investing the $400 excess.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-950/20">
                  <div className="flex items-start space-x-3">
                    <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-blue-800 dark:text-blue-200">Income Pattern Detected</div>
                      <div className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                        Your income peaks every 3 months. Plan major expenses during these high-income periods.
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
                  <div className="flex items-start space-x-3">
                    <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <div className="font-medium text-yellow-800 dark:text-yellow-200">Seasonal Adjustment</div>
                      <div className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                        Q4 typically brings 25% higher income. Prepare to save 50% of the increase for Q1 stability.
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="forecasting" className="space-y-6">
          {/* Cash Flow Scenarios */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>3-Month Cash Flow Forecast</span>
              </CardTitle>
              <CardDescription>Scenario planning for different income outcomes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                {cashFlowScenarios.map((scenario) => (
                  <div
                    key={scenario.scenario}
                    className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                      selectedScenario === scenario.scenario
                        ? "border-accent bg-accent/10"
                        : "border-border hover:border-accent/50"
                    }`}
                    onClick={() => setSelectedScenario(scenario.scenario)}
                  >
                    <div className="text-center">
                      <h3 className="font-semibold">{scenario.scenario}</h3>
                      <div className="text-2xl font-bold mt-2">${scenario.monthlyIncome.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Monthly Income</div>
                      <div className="mt-2">
                        <Badge
                          variant={
                            scenario.riskLevel === "Low"
                              ? "secondary"
                              : scenario.riskLevel === "Medium"
                                ? "outline"
                                : "destructive"
                          }
                        >
                          {scenario.riskLevel} Risk
                        </Badge>
                      </div>
                      <div className="text-sm mt-2">
                        Buffer needed: <span className="font-medium">${scenario.bufferNeeded}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyIncomeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip formatter={(value, name) => [`$${value}`, name === "actual" ? "Actual" : "Predicted"]} />
                  <Bar dataKey="actual" fill="#10b981" name="Actual Income" />
                  <Bar dataKey="predicted" fill="#6b7280" name="Predicted Income" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Risk Assessment */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Risk Assessment</span>
                </CardTitle>
                <CardDescription>Financial stability analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Income Stability</span>
                    <Badge variant="outline">Medium Risk</Badge>
                  </div>
                  <Progress value={65} className="h-2" />
                  <p className="text-xs text-muted-foreground">35% volatility requires active management</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Buffer Adequacy</span>
                    <Badge className="bg-accent/10 text-accent">Low Risk</Badge>
                  </div>
                  <Progress value={85} className="h-2" />
                  <p className="text-xs text-muted-foreground">Strong buffer covers 3+ months of expenses</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Seasonal Impact</span>
                    <Badge variant="secondary">Low Risk</Badge>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-muted-foreground">Predictable seasonal patterns identified</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Optimization Opportunities</span>
                </CardTitle>
                <CardDescription>Ways to improve income stability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <h4 className="font-medium text-accent">Diversify Income Sources</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Add 1-2 additional gig platforms to reduce dependency risk
                  </p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Explore Options
                  </Button>
                </div>

                <div className="p-3 bg-primary/10 rounded-lg">
                  <h4 className="font-medium text-primary">Peak Hour Optimization</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Work during high-demand periods to maximize hourly earnings
                  </p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    View Schedule
                  </Button>
                </div>

                <div className="p-3 bg-muted rounded-lg">
                  <h4 className="font-medium">Skill Development</h4>
                  <p className="text-sm text-muted-foreground mt-1">
                    Higher-skill gigs typically offer more stable, higher pay
                  </p>
                  <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                    Find Courses
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="automation" className="space-y-6">
          {/* Automation Rules */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Settings className="h-5 w-5" />
                <span>Smart Automation Rules</span>
              </CardTitle>
              <CardDescription>Automated responses to income fluctuations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">High-Income Month Rules</h3>
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="auto-save-percentage">Auto-save percentage of excess income</Label>
                      <div className="flex space-x-2">
                        <Input
                          id="auto-save-percentage"
                          value={autoSavePercentage}
                          onChange={(e) => setAutoSavePercentage(e.target.value)}
                          placeholder="40"
                        />
                        <span className="flex items-center text-sm text-muted-foreground">%</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="income-threshold">Trigger when monthly income exceeds</Label>
                      <div className="flex space-x-2">
                        <span className="flex items-center text-sm text-muted-foreground">$</span>
                        <Input
                          id="income-threshold"
                          value={incomeThreshold}
                          onChange={(e) => setIncomeThreshold(e.target.value)}
                          placeholder="4000"
                        />
                      </div>
                    </div>

                    <div className="p-3 bg-accent/10 rounded-lg">
                      <p className="text-sm">
                        <strong>Current Rule:</strong> When income exceeds ${incomeThreshold}, automatically save{" "}
                        {autoSavePercentage}% of the excess amount.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Low-Income Month Rules</h3>
                  <div className="space-y-3">
                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Buffer Withdrawal</span>
                        <Badge className="bg-accent/10 text-accent">Active</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Automatically supplement income when it drops below $2,800/month
                      </p>
                    </div>

                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Expense Alerts</span>
                        <Badge variant="secondary">Active</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Send notifications to reduce non-essential spending during low-income periods
                      </p>
                    </div>

                    <div className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Goal Adjustments</span>
                        <Badge variant="outline">Active</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Temporarily pause non-critical savings goals to maintain cash flow
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end space-x-3">
                <Button variant="outline">Reset to Defaults</Button>
                <Button className="bg-accent hover:bg-accent/90">
                  <Zap className="h-4 w-4 mr-2" />
                  Save Automation Rules
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Automation History */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Automated Actions</CardTitle>
              <CardDescription>History of automated financial decisions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start space-x-4 p-4 border rounded-lg">
                  <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
                    <PiggyBank className="h-5 w-5 text-accent" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Auto-saved $450 from high-income month</h4>
                    <p className="text-sm text-muted-foreground">
                      January income exceeded $4,000 threshold, saved 40% of excess
                    </p>
                    <p className="text-xs text-muted-foreground">2 days ago</p>
                  </div>
                  <Badge className="bg-accent/10 text-accent">Executed</Badge>
                </div>

                <div className="flex items-start space-x-4 p-4 border rounded-lg">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Expense alert triggered</h4>
                    <p className="text-sm text-muted-foreground">
                      Notified about increased dining spending during low-income week
                    </p>
                    <p className="text-xs text-muted-foreground">1 week ago</p>
                  </div>
                  <Badge variant="secondary">Completed</Badge>
                </div>

                <div className="flex items-start space-x-4 p-4 border rounded-lg">
                  <div className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center">
                    <Target className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">Goal contribution adjusted</h4>
                    <p className="text-sm text-muted-foreground">
                      Temporarily reduced house down payment savings during income dip
                    </p>
                    <p className="text-xs text-muted-foreground">2 weeks ago</p>
                  </div>
                  <Badge variant="outline">Reversed</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="strategies" className="space-y-6">
          {/* Gig Work Optimization */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Peak Earning Opportunities</span>
                </CardTitle>
                <CardDescription>Maximize income during high-demand periods</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-accent/10 rounded-lg">
                  <h4 className="font-semibold text-accent mb-2">Best Earning Times</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Weekday Lunch (11 AM - 2 PM)</span>
                      <span className="font-medium">$28/hour avg</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Weekend Evenings (6 PM - 10 PM)</span>
                      <span className="font-medium">$32/hour avg</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Friday/Saturday Late Night</span>
                      <span className="font-medium">$35/hour avg</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">Seasonal Patterns</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Holiday Season (Nov-Dec)</span>
                      <span className="font-medium">+25% earnings</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Summer Months (Jun-Aug)</span>
                      <span className="font-medium">+15% earnings</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Tax Season (Jan-Apr)</span>
                      <span className="font-medium">-10% earnings</span>
                    </div>
                  </div>
                </div>

                <Button className="w-full">
                  <Calendar className="h-4 w-4 mr-2" />
                  Optimize My Schedule
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5" />
                  <span>Income Diversification</span>
                </CardTitle>
                <CardDescription>Reduce risk through multiple income streams</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Primary Platform</span>
                      <span className="text-sm text-muted-foreground">65% of income</span>
                    </div>
                    <Progress value={65} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Consider reducing dependency</p>
                  </div>

                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Secondary Platform</span>
                      <span className="text-sm text-muted-foreground">25% of income</span>
                    </div>
                    <Progress value={25} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Good diversification</p>
                  </div>

                  <div className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium">Other Sources</span>
                      <span className="text-sm text-muted-foreground">10% of income</span>
                    </div>
                    <Progress value={10} className="h-2" />
                    <p className="text-xs text-muted-foreground mt-1">Room for growth</p>
                  </div>
                </div>

                <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                  <h4 className="font-medium text-yellow-800 dark:text-yellow-200 mb-2">Recommendation</h4>
                  <p className="text-sm text-yellow-700 dark:text-yellow-300">
                    Add 1-2 more income sources to reduce risk. Target: No single source above 50% of total income.
                  </p>
                </div>

                <Button variant="outline" className="w-full bg-transparent">
                  Explore New Platforms
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Financial Strategies */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="h-5 w-5" />
                <span>Variable Income Financial Strategies</span>
              </CardTitle>
              <CardDescription>Proven techniques for managing irregular income</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">The 50/30/20 Flex Rule</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Adapt the classic budgeting rule for variable income by using your lowest monthly income as the
                    base.
                  </p>
                  <Badge variant="outline">Beginner Friendly</Badge>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Income Smoothing Buffer</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Maintain 2-3 months of expenses in a separate account to smooth out income fluctuations.
                  </p>
                  <Badge className="bg-accent/10 text-accent">Recommended</Badge>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Percentage-Based Savings</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Save a fixed percentage of each payment rather than a fixed dollar amount.
                  </p>
                  <Badge variant="secondary">Advanced</Badge>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Quarterly Tax Reserves</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Set aside 25-30% of each payment for taxes to avoid year-end surprises.
                  </p>
                  <Badge variant="destructive">Critical</Badge>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Multiple Emergency Funds</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Separate funds for personal emergencies, business expenses, and income gaps.
                  </p>
                  <Badge variant="outline">Pro Tip</Badge>
                </div>

                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-2">Automated Scaling</h4>
                  <p className="text-sm text-muted-foreground mb-3">
                    Automatically adjust savings and spending based on income levels each month.
                  </p>
                  <Badge className="bg-primary/10 text-primary">Smart</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
