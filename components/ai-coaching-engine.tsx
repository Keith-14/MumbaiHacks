"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Brain,
  MessageCircle,
  TrendingUp,
  Target,
  Lightbulb,
  Zap,
  AlertTriangle,
  CheckCircle,
  Send,
  Sparkles,
  BarChart3,
  DollarSign,
  PiggyBank,
  CreditCard,
} from "lucide-react"

interface AIInsight {
  id: string
  type: "recommendation" | "alert" | "achievement" | "prediction"
  title: string
  description: string
  impact: "high" | "medium" | "low"
  category: "spending" | "saving" | "income" | "debt" | "investment"
  confidence: number
  actionable: boolean
  timestamp: string
}

interface ChatMessage {
  id: string
  type: "user" | "ai"
  content: string
  timestamp: string
  insights?: string[]
}

export function AICoachingEngine() {
  const [activeTab, setActiveTab] = useState("insights")
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Hi Alex! I've been analyzing your financial patterns and I have some exciting insights to share. Your income increased 23% last month, but I noticed an opportunity to optimize your savings strategy. Would you like me to explain?",
      timestamp: "2 minutes ago",
      insights: ["income-increase", "savings-opportunity"],
    },
  ])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  const aiInsights: AIInsight[] = [
    {
      id: "1",
      type: "recommendation",
      title: "Optimize Variable Income Buffer",
      description:
        "Your income varies by 35% month-to-month. I recommend creating a buffer by saving 40% of above-average months to smooth out lean periods.",
      impact: "high",
      category: "income",
      confidence: 92,
      actionable: true,
      timestamp: "5 minutes ago",
    },
    {
      id: "2",
      type: "alert",
      title: "Subscription Spending Spike",
      description:
        "You're spending $127/month on subscriptions but only actively using 60% of them. Potential monthly savings: $51.",
      impact: "medium",
      category: "spending",
      confidence: 88,
      actionable: true,
      timestamp: "1 hour ago",
    },
    {
      id: "3",
      type: "achievement",
      title: "Excellent Debt Progress",
      description: "You've reduced your debt by $180 this month, staying ahead of your payoff schedule by 2 weeks!",
      impact: "high",
      category: "debt",
      confidence: 100,
      actionable: false,
      timestamp: "2 hours ago",
    },
    {
      id: "4",
      type: "prediction",
      title: "Emergency Fund Goal Within Reach",
      description:
        "Based on your current savings rate, you'll reach your 3-month emergency fund goal by March 15th - 3 weeks ahead of schedule!",
      impact: "medium",
      category: "saving",
      confidence: 85,
      actionable: false,
      timestamp: "3 hours ago",
    },
    {
      id: "5",
      type: "recommendation",
      title: "Automate High-Income Month Savings",
      description:
        "When your monthly income exceeds $4,000, automatically transfer the excess to your emergency fund to capitalize on good months.",
      impact: "high",
      category: "saving",
      confidence: 90,
      actionable: true,
      timestamp: "4 hours ago",
    },
  ]

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "recommendation":
        return <Lightbulb className="h-5 w-5" />
      case "alert":
        return <AlertTriangle className="h-5 w-5" />
      case "achievement":
        return <CheckCircle className="h-5 w-5" />
      case "prediction":
        return <TrendingUp className="h-5 w-5" />
      default:
        return <Brain className="h-5 w-5" />
    }
  }

  const getInsightColor = (type: string) => {
    switch (type) {
      case "recommendation":
        return "text-primary"
      case "alert":
        return "text-accent"
      case "achievement":
        return "text-accent"
      case "prediction":
        return "text-primary"
      default:
        return "text-muted-foreground"
    }
  }

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case "high":
        return <Badge className="bg-accent/10 text-accent">High Impact</Badge>
      case "medium":
        return <Badge variant="secondary">Medium Impact</Badge>
      case "low":
        return <Badge variant="outline">Low Impact</Badge>
      default:
        return null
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
      case "investment":
        return <TrendingUp className="h-4 w-4" />
      default:
        return <Brain className="h-4 w-4" />
    }
  }

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: newMessage,
      timestamp: "Just now",
    }

    setChatMessages((prev) => [...prev, userMessage])
    setNewMessage("")
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: generateAIResponse(newMessage),
        timestamp: "Just now",
      }
      setChatMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 2000)
  }

  const generateAIResponse = (userMessage: string): string => {
    const responses = [
      "Great question! Based on your spending patterns, I'd recommend focusing on your variable income first. Since your income fluctuates by 35%, creating a buffer will give you more financial stability.",
      "I can see you're interested in optimizing your finances. Your debt reduction progress has been excellent - you're ahead of schedule! Let's build on that momentum.",
      "That's a smart approach! Your emergency fund is at 70% of your goal. With your current savings rate, you could reach 100% by March if you automate transfers during high-income months.",
      "I've noticed your subscription spending could be optimized. You're paying for services you rarely use. Would you like me to identify which ones to cancel first?",
      "Your financial discipline has been impressive! The key is maintaining consistency even when income varies. I can help you create automated rules for different income scenarios.",
    ]
    return responses[Math.floor(Math.random() * responses.length)]
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold flex items-center space-x-2">
            <Brain className="h-6 w-6 text-primary" />
            <span>AI Financial Coach</span>
          </h2>
          <p className="text-muted-foreground">Personalized insights and recommendations powered by machine learning</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="bg-accent/10 text-accent-foreground">
            <Sparkles className="h-3 w-3 mr-1" />
            Learning Active
          </Badge>
          <Badge variant="outline">Confidence: 89%</Badge>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
          <TabsTrigger value="chat">Coach Chat</TabsTrigger>
          <TabsTrigger value="patterns">Behavior Patterns</TabsTrigger>
          <TabsTrigger value="predictions">Predictions</TabsTrigger>
        </TabsList>

        <TabsContent value="insights" className="space-y-6">
          {/* AI Learning Status */}
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Zap className="h-5 w-5 text-primary" />
                  <CardTitle className="text-primary">AI Learning Progress</CardTitle>
                </div>
                <Badge variant="secondary">89% Confidence</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Spending Pattern Analysis</span>
                    <span>95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Income Variability Model</span>
                    <span>87%</span>
                  </div>
                  <Progress value={87} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Goal Achievement Prediction</span>
                    <span>82%</span>
                  </div>
                  <Progress value={82} className="h-2" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                The AI has analyzed 3 months of your financial data and is continuously learning from your behavior
                patterns.
              </p>
            </CardContent>
          </Card>

          {/* AI Insights List */}
          <div className="space-y-4">
            {aiInsights.map((insight) => (
              <Card key={insight.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center ${getInsightColor(insight.type)}`}
                      >
                        {getInsightIcon(insight.type)}
                      </div>
                      <div>
                        <h3 className="font-semibold">{insight.title}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          {getCategoryIcon(insight.category)}
                          <span className="text-sm text-muted-foreground capitalize">{insight.category}</span>
                          <span className="text-xs text-muted-foreground">• {insight.timestamp}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getImpactBadge(insight.impact)}
                      <Badge variant="outline" className="text-xs">
                        {insight.confidence}% sure
                      </Badge>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">{insight.description}</p>

                  {insight.actionable && (
                    <div className="flex space-x-2">
                      <Button size="sm" className="bg-accent hover:bg-accent/90">
                        Apply Suggestion
                      </Button>
                      <Button variant="outline" size="sm">
                        Learn More
                      </Button>
                      <Button variant="ghost" size="sm">
                        Not Interested
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="chat" className="space-y-6">
          <Card className="h-[600px] flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-5 w-5" />
                <span>Chat with Your AI Coach</span>
              </CardTitle>
              <CardDescription>Ask questions about your finances and get personalized advice</CardDescription>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col">
              {/* Chat Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto mb-4">
                {chatMessages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`flex items-start space-x-2 max-w-[80%] ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarFallback
                          className={
                            message.type === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-accent text-accent-foreground"
                          }
                        >
                          {message.type === "user" ? "U" : "AI"}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`rounded-lg p-3 ${message.type === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex justify-start">
                    <div className="flex items-start space-x-2">
                      <Avatar className="w-8 h-8">
                        <AvatarFallback className="bg-accent text-accent-foreground">AI</AvatarFallback>
                      </Avatar>
                      <div className="bg-muted rounded-lg p-3">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                          <div
                            className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                            style={{ animationDelay: "0.1s" }}
                          ></div>
                          <div
                            className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                            style={{ animationDelay: "0.2s" }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <div className="flex space-x-2">
                <Textarea
                  placeholder="Ask me about your finances..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSendMessage())}
                  className="flex-1 min-h-[40px] max-h-[120px]"
                />
                <Button onClick={handleSendMessage} disabled={!newMessage.trim() || isTyping}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Spending Behavior Analysis</CardTitle>
                <CardDescription>AI-detected patterns in your spending habits</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-accent/10 rounded-lg">
                  <h4 className="font-semibold text-accent mb-2">Weekend Spending Spike</h4>
                  <p className="text-sm text-muted-foreground">
                    You spend 40% more on weekends, primarily on dining and entertainment.
                  </p>
                  <Badge variant="outline" className="mt-2">
                    85% confidence
                  </Badge>
                </div>

                <div className="p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">Payday Behavior</h4>
                  <p className="text-sm text-muted-foreground">
                    Large purchases typically occur within 3 days of receiving income.
                  </p>
                  <Badge variant="outline" className="mt-2">
                    92% confidence
                  </Badge>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Subscription Creep</h4>
                  <p className="text-sm text-muted-foreground">
                    New subscriptions added monthly but rarely cancelled, creating budget drift.
                  </p>
                  <Badge variant="outline" className="mt-2">
                    78% confidence
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Income Pattern Recognition</CardTitle>
                <CardDescription>Understanding your variable income cycles</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-accent/10 rounded-lg">
                  <h4 className="font-semibold text-accent mb-2">Monthly Variability</h4>
                  <p className="text-sm text-muted-foreground">
                    Income varies by 35% with peaks typically in months 1, 4, 7, and 10.
                  </p>
                  <Badge variant="outline" className="mt-2">
                    89% confidence
                  </Badge>
                </div>

                <div className="p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">Seasonal Trends</h4>
                  <p className="text-sm text-muted-foreground">
                    Q4 shows 25% higher income, likely due to holiday gig work increases.
                  </p>
                  <Badge variant="outline" className="mt-2">
                    91% confidence
                  </Badge>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Recovery Pattern</h4>
                  <p className="text-sm text-muted-foreground">
                    After low-income months, you typically recover within 2-3 months.
                  </p>
                  <Badge variant="outline" className="mt-2">
                    83% confidence
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictions" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="h-5 w-5" />
                  <span>Goal Predictions</span>
                </CardTitle>
                <CardDescription>AI forecasts for your financial goals</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Emergency Fund</span>
                    <Badge className="bg-accent/10 text-accent">On Track</Badge>
                  </div>
                  <Progress value={70} />
                  <p className="text-sm text-muted-foreground">Predicted completion: March 15, 2024 (3 weeks early)</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">Debt Payoff</span>
                    <Badge className="bg-accent/10 text-accent">Ahead of Schedule</Badge>
                  </div>
                  <Progress value={62} />
                  <p className="text-sm text-muted-foreground">Predicted completion: June 8, 2024 (2 weeks early)</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">House Down Payment</span>
                    <Badge variant="outline">Needs Optimization</Badge>
                  </div>
                  <Progress value={26} />
                  <p className="text-sm text-muted-foreground">
                    Predicted completion: January 2026 (with current rate)
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5" />
                  <span>Financial Forecasts</span>
                </CardTitle>
                <CardDescription>3-month outlook based on current patterns</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-accent/10 rounded-lg">
                  <h4 className="font-semibold text-accent mb-2">Net Worth Growth</h4>
                  <p className="text-lg font-bold">+$2,340</p>
                  <p className="text-sm text-muted-foreground">Predicted 3-month increase</p>
                </div>

                <div className="p-4 bg-primary/10 rounded-lg">
                  <h4 className="font-semibold text-primary mb-2">Savings Rate</h4>
                  <p className="text-lg font-bold">18.5%</p>
                  <p className="text-sm text-muted-foreground">Projected average savings rate</p>
                </div>

                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Risk Assessment</h4>
                  <p className="text-lg font-bold text-accent">Low Risk</p>
                  <p className="text-sm text-muted-foreground">Strong emergency fund buffer</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
