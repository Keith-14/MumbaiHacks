"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import {
  Bell,
  BellRing,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  DollarSign,
  Target,
  Calendar,
  Clock,
  Smartphone,
  Mail,
  MessageSquare,
  Settings,
  X,
  Eye,
  Archive,
  Filter,
  Zap,
  Brain,
  PiggyBank,
  CreditCard,
  BarChart3,
} from "lucide-react"

interface Notification {
  id: string
  type: "alert" | "recommendation" | "achievement" | "reminder" | "prediction"
  priority: "high" | "medium" | "low"
  title: string
  message: string
  category: "spending" | "saving" | "income" | "debt" | "goal" | "system"
  timestamp: string
  read: boolean
  actionable: boolean
  actions?: {
    primary?: { label: string; action: string }
    secondary?: { label: string; action: string }
  }
  triggerCondition?: string
  confidence?: number
}

interface NotificationSettings {
  enabled: boolean
  channels: {
    push: boolean
    email: boolean
    sms: boolean
  }
  frequency: "immediate" | "daily" | "weekly"
  quietHours: {
    enabled: boolean
    start: string
    end: string
  }
  categories: {
    spending: boolean
    saving: boolean
    income: boolean
    debt: boolean
    goals: boolean
    achievements: boolean
  }
  thresholds: {
    spendingAlert: number
    savingsGoal: number
    incomeChange: number
  }
}

export function NotificationSystem() {
  const [activeTab, setActiveTab] = useState("inbox")
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "alert",
      priority: "high",
      title: "Unusual Spending Detected",
      message:
        "Your dining expenses are 40% higher than usual this week ($180 vs $128 average). Consider reviewing your recent restaurant visits.",
      category: "spending",
      timestamp: "5 minutes ago",
      read: false,
      actionable: true,
      actions: {
        primary: { label: "Review Transactions", action: "review-spending" },
        secondary: { label: "Set Dining Budget", action: "set-budget" },
      },
      triggerCondition: "Spending > 140% of weekly average",
      confidence: 92,
    },
    {
      id: "2",
      type: "recommendation",
      priority: "medium",
      title: "Income Buffer Opportunity",
      message:
        "Your income this month is 23% above average. Consider transferring $340 to your emergency fund to prepare for variable income months.",
      category: "saving",
      timestamp: "2 hours ago",
      read: false,
      actionable: true,
      actions: {
        primary: { label: "Transfer Funds", action: "transfer-savings" },
        secondary: { label: "Learn More", action: "income-strategy" },
      },
      triggerCondition: "Monthly income > 120% of average",
      confidence: 89,
    },
    {
      id: "3",
      type: "achievement",
      priority: "low",
      title: "Debt Reduction Milestone",
      message:
        "Congratulations! You've paid off $180 in debt this month, putting you 2 weeks ahead of your payoff schedule.",
      category: "debt",
      timestamp: "1 day ago",
      read: true,
      actionable: false,
      triggerCondition: "Debt reduction > monthly target",
    },
    {
      id: "4",
      type: "reminder",
      priority: "medium",
      title: "Emergency Fund Goal Check-in",
      message:
        "You're at 70% of your emergency fund goal ($2,100/$3,000). At your current pace, you'll reach it by March 15th.",
      category: "goal",
      timestamp: "2 days ago",
      read: true,
      actionable: true,
      actions: {
        primary: { label: "Boost Savings", action: "increase-savings" },
        secondary: { label: "Adjust Goal", action: "modify-goal" },
      },
      triggerCondition: "Weekly goal progress check",
    },
    {
      id: "5",
      type: "prediction",
      priority: "low",
      title: "Subscription Renewal Alert",
      message: "Netflix ($15.99) and Spotify ($9.99) will renew in 3 days. You've used Netflix 2 times this month.",
      category: "spending",
      timestamp: "3 days ago",
      read: false,
      actionable: true,
      actions: {
        primary: { label: "Cancel Unused", action: "cancel-subscription" },
        secondary: { label: "Keep All", action: "keep-subscriptions" },
      },
      triggerCondition: "Low usage subscription renewal",
      confidence: 85,
    },
  ])

  const [settings, setSettings] = useState<NotificationSettings>({
    enabled: true,
    channels: {
      push: true,
      email: true,
      sms: false,
    },
    frequency: "immediate",
    quietHours: {
      enabled: true,
      start: "22:00",
      end: "07:00",
    },
    categories: {
      spending: true,
      saving: true,
      income: true,
      debt: true,
      goals: true,
      achievements: true,
    },
    thresholds: {
      spendingAlert: 140,
      savingsGoal: 80,
      incomeChange: 120,
    },
  })

  const [filter, setFilter] = useState<"all" | "unread" | "actionable">("all")

  const getNotificationIcon = (type: string, priority: string) => {
    const iconClass =
      priority === "high" ? "text-destructive" : priority === "medium" ? "text-accent" : "text-muted-foreground"

    switch (type) {
      case "alert":
        return <AlertTriangle className={`h-5 w-5 ${iconClass}`} />
      case "recommendation":
        return <Brain className={`h-5 w-5 ${iconClass}`} />
      case "achievement":
        return <CheckCircle className={`h-5 w-5 ${iconClass}`} />
      case "reminder":
        return <Clock className={`h-5 w-5 ${iconClass}`} />
      case "prediction":
        return <TrendingUp className={`h-5 w-5 ${iconClass}`} />
      default:
        return <Bell className={`h-5 w-5 ${iconClass}`} />
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "spending":
        return <BarChart3 className="h-4 w-4" />
      case "saving":
        return <PiggyBank className="h-4 w-4" />
      case "income":
        return <DollarSign className="h-4 w-4" />
      case "debt":
        return <CreditCard className="h-4 w-4" />
      case "goal":
        return <Target className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "high":
        return <Badge variant="destructive">High Priority</Badge>
      case "medium":
        return <Badge className="bg-accent/10 text-accent">Medium Priority</Badge>
      case "low":
        return <Badge variant="outline">Low Priority</Badge>
      default:
        return null
    }
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, read: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const filteredNotifications = notifications.filter((notif) => {
    switch (filter) {
      case "unread":
        return !notif.read
      case "actionable":
        return notif.actionable
      default:
        return true
    }
  })

  const unreadCount = notifications.filter((n) => !n.read).length

  const updateSettings = (key: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  const updateNestedSettings = (parent: string, key: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [parent]: {
        ...prev[parent as keyof NotificationSettings],
        [key]: value,
      },
    }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center space-x-2">
            <BellRing className="h-6 w-6 text-primary" />
            <span>Smart Notifications</span>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="ml-2">
                {unreadCount}
              </Badge>
            )}
          </h2>
          <p className="text-muted-foreground">Proactive alerts and recommendations based on your financial behavior</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            Mark All Read
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="inbox">
            Inbox
            {unreadCount > 0 && (
              <Badge variant="secondary" className="ml-2 text-xs">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="triggers">Smart Triggers</TabsTrigger>
          <TabsTrigger value="settings">Preferences</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>

        <TabsContent value="inbox" className="space-y-6">
          {/* Filter Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={filter} onValueChange={(value: any) => setFilter(value)}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Notifications</SelectItem>
                  <SelectItem value="unread">Unread Only</SelectItem>
                  <SelectItem value="actionable">Actionable</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="text-sm text-muted-foreground">{filteredNotifications.length} notifications</div>
          </div>

          {/* Notifications List */}
          <div className="space-y-4">
            {filteredNotifications.map((notification) => (
              <Card
                key={notification.id}
                className={`transition-all hover:shadow-md ${!notification.read ? "border-accent/50 bg-accent/5" : ""}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-3">
                      <div className="mt-1">{getNotificationIcon(notification.type, notification.priority)}</div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3
                            className={`font-semibold ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
                          >
                            {notification.title}
                          </h3>
                          {!notification.read && <div className="w-2 h-2 bg-accent rounded-full"></div>}
                        </div>
                        <div className="flex items-center space-x-2 mb-2">
                          {getCategoryIcon(notification.category)}
                          <span className="text-sm text-muted-foreground capitalize">{notification.category}</span>
                          <span className="text-xs text-muted-foreground">• {notification.timestamp}</span>
                          {notification.confidence && (
                            <Badge variant="outline" className="text-xs">
                              {notification.confidence}% confidence
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getPriorityBadge(notification.priority)}
                      <Button variant="ghost" size="sm" onClick={() => deleteNotification(notification.id)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4 ml-8">{notification.message}</p>

                  {notification.triggerCondition && (
                    <div className="ml-8 mb-4 p-2 bg-muted/50 rounded text-xs text-muted-foreground">
                      <strong>Trigger:</strong> {notification.triggerCondition}
                    </div>
                  )}

                  <div className="flex items-center justify-between ml-8">
                    <div className="flex space-x-2">
                      {notification.actionable && notification.actions && (
                        <>
                          {notification.actions.primary && (
                            <Button size="sm" className="bg-accent hover:bg-accent/90">
                              {notification.actions.primary.label}
                            </Button>
                          )}
                          {notification.actions.secondary && (
                            <Button variant="outline" size="sm">
                              {notification.actions.secondary.label}
                            </Button>
                          )}
                        </>
                      )}
                    </div>
                    <div className="flex space-x-1">
                      {!notification.read && (
                        <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      )}
                      <Button variant="ghost" size="sm">
                        <Archive className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="triggers" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5" />
                <span>Smart Trigger Conditions</span>
              </CardTitle>
              <CardDescription>Configure when you want to receive proactive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Spending Alerts</h3>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm">Alert when spending exceeds average by:</Label>
                      <div className="flex items-center space-x-4 mt-2">
                        <Slider
                          value={[settings.thresholds.spendingAlert]}
                          onValueChange={(value) => updateNestedSettings("thresholds", "spendingAlert", value[0])}
                          max={200}
                          min={110}
                          step={10}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium w-12">{settings.thresholds.spendingAlert}%</span>
                      </div>
                    </div>

                    <div className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <AlertTriangle className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium">Weekend Spending Pattern</span>
                        <Switch defaultChecked />
                      </div>
                      <p className="text-xs text-muted-foreground">Alert when weekend spending is unusually high</p>
                    </div>

                    <div className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Calendar className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium">Subscription Renewals</span>
                        <Switch defaultChecked />
                      </div>
                      <p className="text-xs text-muted-foreground">Notify 3 days before unused subscriptions renew</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Income & Savings</h3>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-sm">Income change notification threshold:</Label>
                      <div className="flex items-center space-x-4 mt-2">
                        <Slider
                          value={[settings.thresholds.incomeChange]}
                          onValueChange={(value) => updateNestedSettings("thresholds", "incomeChange", value[0])}
                          max={150}
                          min={110}
                          step={5}
                          className="flex-1"
                        />
                        <span className="text-sm font-medium w-12">{settings.thresholds.incomeChange}%</span>
                      </div>
                    </div>

                    <div className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium">High Income Months</span>
                        <Switch defaultChecked />
                      </div>
                      <p className="text-xs text-muted-foreground">
                        Suggest extra savings when income is above average
                      </p>
                    </div>

                    <div className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Target className="h-4 w-4 text-accent" />
                        <span className="text-sm font-medium">Goal Milestones</span>
                        <Switch defaultChecked />
                      </div>
                      <p className="text-xs text-muted-foreground">Celebrate when reaching 25%, 50%, 75% of goals</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Notification Channels</CardTitle>
                <CardDescription>Choose how you want to receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Smartphone className="h-4 w-4" />
                    <Label>Push Notifications</Label>
                  </div>
                  <Switch
                    checked={settings.channels.push}
                    onCheckedChange={(checked) => updateNestedSettings("channels", "push", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Mail className="h-4 w-4" />
                    <Label>Email Notifications</Label>
                  </div>
                  <Switch
                    checked={settings.channels.email}
                    onCheckedChange={(checked) => updateNestedSettings("channels", "email", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <MessageSquare className="h-4 w-4" />
                    <Label>SMS Notifications</Label>
                  </div>
                  <Switch
                    checked={settings.channels.sms}
                    onCheckedChange={(checked) => updateNestedSettings("channels", "sms", checked)}
                  />
                </div>

                <div className="pt-4 border-t">
                  <Label className="text-sm font-medium">Notification Frequency</Label>
                  <Select value={settings.frequency} onValueChange={(value) => updateSettings("frequency", value)}>
                    <SelectTrigger className="mt-2">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="immediate">Immediate</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                      <SelectItem value="weekly">Weekly Summary</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Notification Categories</CardTitle>
                <CardDescription>Control which types of notifications you receive</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <BarChart3 className="h-4 w-4" />
                    <Label>Spending Alerts</Label>
                  </div>
                  <Switch
                    checked={settings.categories.spending}
                    onCheckedChange={(checked) => updateNestedSettings("categories", "spending", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <PiggyBank className="h-4 w-4" />
                    <Label>Savings Recommendations</Label>
                  </div>
                  <Switch
                    checked={settings.categories.saving}
                    onCheckedChange={(checked) => updateNestedSettings("categories", "saving", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4" />
                    <Label>Income Changes</Label>
                  </div>
                  <Switch
                    checked={settings.categories.income}
                    onCheckedChange={(checked) => updateNestedSettings("categories", "income", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CreditCard className="h-4 w-4" />
                    <Label>Debt Progress</Label>
                  </div>
                  <Switch
                    checked={settings.categories.debt}
                    onCheckedChange={(checked) => updateNestedSettings("categories", "debt", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Target className="h-4 w-4" />
                    <Label>Goal Updates</Label>
                  </div>
                  <Switch
                    checked={settings.categories.goals}
                    onCheckedChange={(checked) => updateNestedSettings("categories", "goals", checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4" />
                    <Label>Achievements</Label>
                  </div>
                  <Switch
                    checked={settings.categories.achievements}
                    onCheckedChange={(checked) => updateNestedSettings("categories", "achievements", checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Quiet Hours</CardTitle>
              <CardDescription>Set times when you don't want to receive notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Enable Quiet Hours</Label>
                <Switch
                  checked={settings.quietHours.enabled}
                  onCheckedChange={(checked) => updateNestedSettings("quietHours", "enabled", checked)}
                />
              </div>

              {settings.quietHours.enabled && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-sm">Start Time</Label>
                    <Select
                      value={settings.quietHours.start}
                      onValueChange={(value) => updateNestedSettings("quietHours", "start", value)}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => {
                          const hour = i.toString().padStart(2, "0")
                          return (
                            <SelectItem key={hour} value={`${hour}:00`}>
                              {hour}:00
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-sm">End Time</Label>
                    <Select
                      value={settings.quietHours.end}
                      onValueChange={(value) => updateNestedSettings("quietHours", "end", value)}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Array.from({ length: 24 }, (_, i) => {
                          const hour = i.toString().padStart(2, "0")
                          return (
                            <SelectItem key={hour} value={`${hour}:00`}>
                              {hour}:00
                            </SelectItem>
                          )
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification History</CardTitle>
              <CardDescription>Review past notifications and their effectiveness</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="text-center p-4 bg-accent/10 rounded-lg">
                    <div className="text-2xl font-bold text-accent">127</div>
                    <p className="text-sm text-muted-foreground">Total Notifications</p>
                  </div>
                  <div className="text-center p-4 bg-primary/10 rounded-lg">
                    <div className="text-2xl font-bold text-primary">89%</div>
                    <p className="text-sm text-muted-foreground">Action Rate</p>
                  </div>
                  <div className="text-center p-4 bg-muted rounded-lg">
                    <div className="text-2xl font-bold">$2,340</div>
                    <p className="text-sm text-muted-foreground">Money Saved</p>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-semibold mb-3">Most Effective Notifications</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center p-2 bg-muted/50 rounded">
                      <span className="text-sm">Subscription cancellation alerts</span>
                      <Badge className="bg-accent/10 text-accent">95% action rate</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-muted/50 rounded">
                      <span className="text-sm">High income month savings suggestions</span>
                      <Badge className="bg-accent/10 text-accent">87% action rate</Badge>
                    </div>
                    <div className="flex justify-between items-center p-2 bg-muted/50 rounded">
                      <span className="text-sm">Unusual spending pattern alerts</span>
                      <Badge className="bg-accent/10 text-accent">82% action rate</Badge>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
