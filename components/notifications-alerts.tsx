"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, AlertTriangle, CheckCircle, Clock } from "lucide-react"

interface Alert {
  id: string
  type: "bill" | "risk" | "milestone" | "reminder"
  title: string
  message: string
  priority: "high" | "medium" | "low"
  action?: string
}

const alerts: Alert[] = [
  {
    id: "1",
    type: "risk",
    title: "Unusual Spending",
    message: "Dining out is 40% higher than usual this week",
    priority: "high",
    action: "Review",
  },
  {
    id: "2",
    type: "bill",
    title: "Netflix Renewal",
    message: "Renews in 3 days - You've watched 2 times this month",
    priority: "medium",
    action: "Cancel",
  },
  {
    id: "3",
    type: "milestone",
    title: "Goal Progress",
    message: "You're on track to save $340 extra this month",
    priority: "low",
  },
]

export function NotificationsAlerts() {
  const unreadCount = alerts.length

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-accent" />
              Notifications & Alerts
              {unreadCount > 0 && (
                <Badge variant="destructive" className="text-xs h-6 px-2">
                  {unreadCount}
                </Badge>
              )}
            </CardTitle>
            <CardDescription>Bills, risks, and important updates</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="w-full rounded-none border-b justify-start px-6 h-12 bg-transparent">
            <TabsTrigger
              value="active"
              className="rounded-none border-b-2 border-b-transparent data-[state=active]:border-b-accent"
            >
              Active
            </TabsTrigger>
            <TabsTrigger
              value="bills"
              className="rounded-none border-b-2 border-b-transparent data-[state=active]:border-b-accent"
            >
              Bills
            </TabsTrigger>
            <TabsTrigger
              value="risks"
              className="rounded-none border-b-2 border-b-transparent data-[state=active]:border-b-accent"
            >
              Risks
            </TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="p-0">
            <div className="space-y-0">
              {alerts.map((alert, idx) => {
                const getIcon = () => {
                  switch (alert.type) {
                    case "risk":
                      return <AlertTriangle className="h-5 w-5 text-destructive" />
                    case "bill":
                      return <Clock className="h-5 w-5 text-yellow-600" />
                    case "milestone":
                      return <CheckCircle className="h-5 w-5 text-green-600" />
                    default:
                      return <Bell className="h-5 w-5" />
                  }
                }

                return (
                  <div
                    key={alert.id}
                    className={`px-6 py-4 flex items-start justify-between hover:bg-muted/50 transition-colors ${idx !== alerts.length - 1 ? "border-b" : ""}`}
                  >
                    <div className="flex items-start gap-4">
                      <div className="mt-1">{getIcon()}</div>
                      <div>
                        <p className="font-medium text-foreground">{alert.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{alert.message}</p>
                      </div>
                    </div>
                    {alert.action && (
                      <Button size="sm" variant="outline" className="flex-shrink-0 bg-transparent">
                        {alert.action}
                      </Button>
                    )}
                  </div>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="bills" className="p-6">
            <p className="text-sm text-muted-foreground">1 upcoming bill renewal</p>
          </TabsContent>

          <TabsContent value="risks" className="p-6">
            <p className="text-sm text-muted-foreground">1 behavioral alert detected</p>
          </TabsContent>
        </Tabs>

        <div className="p-6 border-t bg-muted/30">
          <Button variant="outline" className="w-full bg-transparent">
            View Full Notifications Center →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
