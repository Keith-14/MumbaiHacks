"use client"

import type React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, PiggyBank, TrendingUp, ChevronRight } from "lucide-react"

interface Goal {
  id: string
  name: string
  current: number
  target: number
  deadline?: string
  category: string
  icon: React.ReactNode
}

const goals: Goal[] = [
  {
    id: "1",
    name: "Emergency Fund",
    current: 2100,
    target: 3000,
    deadline: "Mar 15, 2025",
    category: "savings",
    icon: <PiggyBank className="h-4 w-4" />,
  },
  {
    id: "2",
    name: "Debt Payoff",
    current: 1240,
    target: 2000,
    category: "debt",
    icon: <TrendingUp className="h-4 w-4" />,
  },
  {
    id: "3",
    name: "House Down Payment",
    current: 5200,
    target: 20000,
    deadline: "Dec 31, 2025",
    category: "investment",
    icon: <Target className="h-4 w-4" />,
  },
]

export function GoalsSavingsPanel() {
  const getProgress = (current: number, target: number) => (current / target) * 100

  return (
    <Card>
      <CardHeader className="border-b">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-accent" />
              Your Goals
            </CardTitle>
            <CardDescription>Track progress toward financial milestones</CardDescription>
          </div>
          <Button size="sm" variant="outline">
            + New Goal
          </Button>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="space-y-0">
          {goals.map((goal, idx) => {
            const progress = getProgress(goal.current, goal.target)
            return (
              <div
                key={goal.id}
                className={`p-6 hover:bg-muted/50 transition-colors cursor-pointer group ${idx !== goals.length - 1 ? "border-b" : ""}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                      {goal.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{goal.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </div>

                <Progress value={progress} className="h-2 mb-2" />

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-accent">{Math.round(progress)}% complete</span>
                  {goal.deadline && (
                    <Badge variant="outline" className="text-xs">
                      {goal.deadline}
                    </Badge>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="p-6 border-t bg-muted/30">
          <p className="text-sm text-muted-foreground mb-3">
            💡 <strong>Savings Rules</strong> automate your money toward these goals
          </p>
          <Button variant="outline" size="sm" className="w-full bg-transparent">
            Set Up Automation
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
