"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Brain, Lightbulb, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react"

interface Recommendation {
  id: string
  type: "insight" | "warning" | "opportunity" | "achievement"
  title: string
  description: string
  impact: "high" | "medium" | "low"
  confidence: number
  action?: { label: string; href?: string }
}

const recommendations: Recommendation[] = [
  {
    id: "1",
    type: "opportunity",
    title: "Boost Emergency Fund",
    description: "Your income is 23% above average this month. Transfer $340 to reach your emergency fund goal faster.",
    impact: "high",
    confidence: 92,
    action: { label: "Transfer Now" },
  },
  {
    id: "2",
    type: "warning",
    title: "Subscription Review",
    description: "You're paying $127/month for subscriptions but only using 60% of them. Potential savings: $51/month.",
    impact: "medium",
    confidence: 88,
    action: { label: "Review Subscriptions" },
  },
  {
    id: "3",
    type: "insight",
    title: "Dining Spike Detected",
    description: "Your restaurant spending is 40% higher than usual this week. Consider meal planning to optimize.",
    impact: "low",
    confidence: 85,
    action: { label: "View Details" },
  },
]

export function AIRecommendationsFeed() {
  const getIcon = (type: string) => {
    switch (type) {
      case "opportunity":
        return <Lightbulb className="h-5 w-5 text-accent" />
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-600" />
      case "achievement":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "insight":
        return <TrendingUp className="h-5 w-5 text-blue-600" />
      default:
        return <Brain className="h-5 w-5" />
    }
  }

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-primary" />
              AI Recommendations
            </CardTitle>
            <CardDescription>Smart nudges based on your financial behavior</CardDescription>
          </div>
          <Badge className="bg-accent/10 text-accent">3 New</Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="space-y-0">
          {recommendations.map((rec, idx) => (
            <div
              key={rec.id}
              className={`p-6 flex items-start gap-4 hover:bg-muted/50 transition-colors ${idx !== recommendations.length - 1 ? "border-b" : ""}`}
            >
              <div className="mt-1">{getIcon(rec.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div>
                    <h3 className="font-semibold text-foreground">{rec.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{rec.description}</p>
                  </div>
                  <Badge
                    variant={rec.impact === "high" ? "default" : rec.impact === "medium" ? "secondary" : "outline"}
                    className="flex-shrink-0 text-xs"
                  >
                    {rec.impact === "high" ? "High Impact" : rec.impact === "medium" ? "Medium" : "Low"}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  {rec.action && (
                    <Button size="sm" className="bg-accent hover:bg-accent/90">
                      {rec.action.label}
                    </Button>
                  )}
                  <span className="text-xs text-muted-foreground">{rec.confidence}% confidence</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="p-6 border-t bg-muted/30">
          <Button variant="outline" className="w-full bg-transparent">
            View All Recommendations →
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
