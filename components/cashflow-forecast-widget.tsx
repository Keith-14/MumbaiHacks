"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"
import { Calendar, TrendingUp, AlertCircle, CheckCircle } from "lucide-react"

const forecast7Days = [
  { day: "Mon", balance: 4230, expenses: 450, projected: 3780 },
  { day: "Tue", balance: 3780, expenses: 280, projected: 3500 },
  { day: "Wed", balance: 3500, expenses: 150, projected: 3350 },
  { day: "Thu", balance: 3350, expenses: 520, projected: 2830 },
  { day: "Fri", balance: 2830, expenses: 0, projected: 2830 },
  { day: "Sat", balance: 2830, expenses: 380, projected: 2450 },
  { day: "Sun", balance: 2450, expenses: 200, projected: 2250 },
]

const forecast30Days = [
  { week: "W1", balance: 4230, expenses: 1800, projected: 2430 },
  { week: "W2", balance: 2430, expenses: 1600, projected: 830 },
  { week: "W3", balance: 830, expenses: 1500, projected: -670 },
  { week: "W4", balance: -670, expenses: 800, projected: -1470 },
]

export function CashflowForecastWidget() {
  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-accent" />
              Cash Flow Forecast
            </CardTitle>
            <CardDescription>7 and 30-day projections based on spending patterns</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Tabs defaultValue="7-day" className="w-full">
          <TabsList className="w-full rounded-none border-b justify-start px-6 h-12 bg-transparent">
            <TabsTrigger
              value="7-day"
              className="rounded-none border-b-2 border-b-transparent data-[state=active]:border-b-accent"
            >
              7-Day Forecast
            </TabsTrigger>
            <TabsTrigger
              value="30-day"
              className="rounded-none border-b-2 border-b-transparent data-[state=active]:border-b-accent"
            >
              30-Day Forecast
            </TabsTrigger>
          </TabsList>

          <TabsContent value="7-day" className="p-6">
            <div className="space-y-4">
              <ResponsiveContainer width="100%" height={280}>
                <AreaChart data={forecast7Days}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => `$${value.toLocaleString()}`}
                    contentStyle={{ backgroundColor: "var(--background)", border: "1px solid var(--border)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="projected"
                    stroke="#10b981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorBalance)"
                  />
                </AreaChart>
              </ResponsiveContainer>

              {/* Forecast Alerts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-green-700 dark:text-green-200">Healthy Balance</p>
                      <p className="text-xs text-green-600 dark:text-green-300">$2,250 after 7 days</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-blue-700 dark:text-blue-200">Avg Daily Spend</p>
                      <p className="text-xs text-blue-600 dark:text-blue-300">$280/day</p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-amber-700 dark:text-amber-200">Peak Days: Thu, Sat</p>
                      <p className="text-xs text-amber-600 dark:text-amber-300">Plan accordingly</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="30-day" className="p-6">
            <div className="space-y-4">
              <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-200 dark:border-yellow-900 rounded-lg mb-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-yellow-700 dark:text-yellow-200">Cash Flow Alert</p>
                    <p className="text-xs text-yellow-600 dark:text-yellow-300 mt-1">
                      At current spending rate, you'll need additional income by week 3. Consider income smoothing
                      strategies.
                    </p>
                    <Button variant="outline" size="sm" className="mt-2 h-7 text-xs bg-transparent">
                      View Strategies
                    </Button>
                  </div>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={forecast30Days}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip
                    formatter={(value) => `$${value.toLocaleString()}`}
                    contentStyle={{ backgroundColor: "var(--background)", border: "1px solid var(--border)" }}
                  />
                  <Line type="monotone" dataKey="projected" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>

              <div className="pt-4">
                <p className="text-sm text-muted-foreground mb-3">Recommended Actions:</p>
                <ul className="space-y-2">
                  <li className="text-sm flex items-start gap-2">
                    <span className="text-accent font-bold">→</span>
                    <span>Prepare for week 3 by increasing gig work or deferring expenses</span>
                  </li>
                  <li className="text-sm flex items-start gap-2">
                    <span className="text-accent font-bold">→</span>
                    <span>Consider income smoothing buffer to bridge low-income weeks</span>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
