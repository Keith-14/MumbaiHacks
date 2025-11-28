"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import {
  Target,
  Plus,
  Edit3,
  Trash2,
  Calendar,
  DollarSign,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Trophy,
  PiggyBank,
  Home,
  Car,
  GraduationCap,
  Plane,
  Heart,
  CreditCard,
} from "lucide-react"

const goalTypes = [
  { id: "emergency", name: "Emergency Fund", icon: PiggyBank, color: "text-blue-500" },
  { id: "debt", name: "Debt Payoff", icon: CreditCard, color: "text-red-500" },
  { id: "house", name: "House Down Payment", icon: Home, color: "text-green-500" },
  { id: "car", name: "Car Purchase", icon: Car, color: "text-purple-500" },
  { id: "education", name: "Education", icon: GraduationCap, color: "text-indigo-500" },
  { id: "vacation", name: "Vacation", icon: Plane, color: "text-orange-500" },
  { id: "wedding", name: "Wedding", icon: Heart, color: "text-pink-500" },
  { id: "retirement", name: "Retirement", icon: Trophy, color: "text-yellow-500" },
]

const existingGoals = [
  {
    id: 1,
    type: "emergency",
    name: "Emergency Fund",
    targetAmount: 3000,
    currentAmount: 2100,
    targetDate: "2024-08-15",
    monthlyContribution: 300,
    status: "on-track",
    priority: "high",
    aiRecommendation: "Increase monthly contribution by $50 to reach goal 1 month earlier",
  },
  {
    id: 2,
    type: "debt",
    name: "Credit Card Debt Payoff",
    targetAmount: 2000,
    currentAmount: 760,
    targetDate: "2024-09-30",
    monthlyContribution: 180,
    status: "ahead",
    priority: "high",
    aiRecommendation: "Great progress! Consider the avalanche method for remaining balance",
  },
  {
    id: 3,
    type: "house",
    name: "House Down Payment",
    targetAmount: 20000,
    currentAmount: 5200,
    targetDate: "2025-12-31",
    monthlyContribution: 800,
    status: "behind",
    priority: "medium",
    aiRecommendation: "Consider increasing income or reducing target to stay on schedule",
  },
  {
    id: 4,
    type: "vacation",
    name: "Europe Trip",
    targetAmount: 4500,
    currentAmount: 1200,
    targetDate: "2024-07-01",
    monthlyContribution: 550,
    status: "on-track",
    priority: "low",
    aiRecommendation: "On track! Consider booking flights early for better deals",
  },
]

export function GoalSetting() {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)
  const [goals, setGoals] = useState(existingGoals)
  const [newGoal, setNewGoal] = useState({
    type: "",
    name: "",
    targetAmount: "",
    targetDate: "",
    monthlyContribution: "",
    priority: "medium",
  })

  const getStatusColor = (status) => {
    switch (status) {
      case "ahead":
        return "text-green-600 bg-green-50 dark:bg-green-950/20"
      case "on-track":
        return "text-blue-600 bg-blue-50 dark:bg-blue-950/20"
      case "behind":
        return "text-red-600 bg-red-50 dark:bg-red-950/20"
      default:
        return "text-gray-600 bg-gray-50 dark:bg-gray-950/20"
    }
  }

  const getProgressPercentage = (current, target) => {
    return Math.min((current / target) * 100, 100)
  }

  const calculateMonthsToGoal = (current, target, monthly) => {
    if (monthly <= 0) return "∞"
    return Math.ceil((target - current) / monthly)
  }

  const handleCreateGoal = () => {
    if (newGoal.name && newGoal.targetAmount && newGoal.targetDate) {
      const goalType = goalTypes.find((type) => type.id === newGoal.type)
      const goal = {
        id: Date.now(),
        ...newGoal,
        targetAmount: Number.parseFloat(newGoal.targetAmount),
        monthlyContribution: Number.parseFloat(newGoal.monthlyContribution) || 0,
        currentAmount: 0,
        status: "on-track",
        aiRecommendation: "New goal created! I'll analyze your spending patterns to optimize your strategy.",
      }
      setGoals([...goals, goal])
      setNewGoal({
        type: "",
        name: "",
        targetAmount: "",
        targetDate: "",
        monthlyContribution: "",
        priority: "medium",
      })
      setShowCreateForm(false)
    }
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold">Financial Goals</h2>
          <p className="text-muted-foreground">Set, track, and achieve your financial objectives with AI guidance</p>
        </div>
        <Button onClick={() => setShowCreateForm(true)} className="bg-accent hover:bg-accent/90">
          <Plus className="h-4 w-4 mr-2" />
          Create New Goal
        </Button>
      </div>

      {/* Goal Creation Form */}
      {showCreateForm && (
        <Card className="border-accent/20">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5" />
              <span>Create New Financial Goal</span>
            </CardTitle>
            <CardDescription>Set up a new goal with AI-powered recommendations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="goal-type">Goal Type</Label>
                <Select value={newGoal.type} onValueChange={(value) => setNewGoal({ ...newGoal, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select goal type" />
                  </SelectTrigger>
                  <SelectContent>
                    {goalTypes.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        <div className="flex items-center space-x-2">
                          <type.icon className={`h-4 w-4 ${type.color}`} />
                          <span>{type.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="goal-name">Goal Name</Label>
                <Input
                  id="goal-name"
                  placeholder="e.g., Emergency Fund"
                  value={newGoal.name}
                  onChange={(e) => setNewGoal({ ...newGoal, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="target-amount">Target Amount ($)</Label>
                <Input
                  id="target-amount"
                  type="number"
                  placeholder="5000"
                  value={newGoal.targetAmount}
                  onChange={(e) => setNewGoal({ ...newGoal, targetAmount: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="target-date">Target Date</Label>
                <Input
                  id="target-date"
                  type="date"
                  value={newGoal.targetDate}
                  onChange={(e) => setNewGoal({ ...newGoal, targetDate: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="monthly-contribution">Monthly Contribution ($)</Label>
                <Input
                  id="monthly-contribution"
                  type="number"
                  placeholder="200"
                  value={newGoal.monthlyContribution}
                  onChange={(e) => setNewGoal({ ...newGoal, monthlyContribution: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="priority">Priority</Label>
                <Select value={newGoal.priority} onValueChange={(value) => setNewGoal({ ...newGoal, priority: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High Priority</SelectItem>
                    <SelectItem value="medium">Medium Priority</SelectItem>
                    <SelectItem value="low">Low Priority</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex justify-end space-x-3 pt-4">
              <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateGoal} className="bg-accent hover:bg-accent/90">
                Create Goal
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Goals Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{goals.length}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1 text-accent" />2 on track
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Target</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${goals.reduce((sum, goal) => sum + goal.targetAmount, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Across all goals</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Saved</CardTitle>
            <PiggyBank className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${goals.reduce((sum, goal) => sum + goal.currentAmount, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              {Math.round(
                (goals.reduce((sum, goal) => sum + goal.currentAmount, 0) /
                  goals.reduce((sum, goal) => sum + goal.targetAmount, 0)) *
                  100,
              )}
              % of total target
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Monthly Commitment</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${goals.reduce((sum, goal) => sum + goal.monthlyContribution, 0).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Total monthly savings</p>
          </CardContent>
        </Card>
      </div>

      {/* Goals List */}
      <div className="space-y-6">
        {goals.map((goal) => {
          const goalType = goalTypes.find((type) => type.id === goal.type)
          const progress = getProgressPercentage(goal.currentAmount, goal.targetAmount)
          const monthsToGoal = calculateMonthsToGoal(goal.currentAmount, goal.targetAmount, goal.monthlyContribution)

          return (
            <Card key={goal.id} className="relative">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    {goalType && <goalType.icon className={`h-6 w-6 ${goalType.color}`} />}
                    <div>
                      <CardTitle className="text-lg">{goal.name}</CardTitle>
                      <CardDescription>
                        Target: ${goal.targetAmount.toLocaleString()} by{" "}
                        {new Date(goal.targetDate).toLocaleDateString()}
                      </CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className={`${getStatusColor(goal.status)} border-current`}>
                      {goal.status === "ahead" && <CheckCircle className="h-3 w-3 mr-1" />}
                      {goal.status === "behind" && <AlertCircle className="h-3 w-3 mr-1" />}
                      {goal.status === "on-track" && <Target className="h-3 w-3 mr-1" />}
                      {goal.status.replace("-", " ")}
                    </Badge>
                    <Badge
                      variant={
                        goal.priority === "high" ? "destructive" : goal.priority === "medium" ? "secondary" : "outline"
                      }
                    >
                      {goal.priority} priority
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>
                      ${goal.currentAmount.toLocaleString()} / ${goal.targetAmount.toLocaleString()} (
                      {Math.round(progress)}%)
                    </span>
                  </div>
                  <Progress value={progress} className="h-3" />
                </div>

                {/* Goal Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="text-center p-3 bg-card border rounded-lg">
                    <div className="text-sm text-muted-foreground">Monthly Contribution</div>
                    <div className="text-lg font-semibold">${goal.monthlyContribution}</div>
                  </div>
                  <div className="text-center p-3 bg-card border rounded-lg">
                    <div className="text-sm text-muted-foreground">Months to Goal</div>
                    <div className="text-lg font-semibold">{monthsToGoal}</div>
                  </div>
                  <div className="text-center p-3 bg-card border rounded-lg">
                    <div className="text-sm text-muted-foreground">Remaining</div>
                    <div className="text-lg font-semibold">
                      ${(goal.targetAmount - goal.currentAmount).toLocaleString()}
                    </div>
                  </div>
                </div>

                {/* AI Recommendation */}
                <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Target className="h-3 w-3 text-accent-foreground" />
                    </div>
                    <div>
                      <div className="font-medium text-accent mb-1">AI Recommendation</div>
                      <div className="text-sm text-muted-foreground">{goal.aiRecommendation}</div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-between items-center pt-2">
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Edit3 className="h-4 w-4 mr-2" />
                      Edit Goal
                    </Button>
                    <Button variant="outline" size="sm">
                      Add Funds
                    </Button>
                  </div>
                  <Button variant="ghost" size="sm" className="text-red-500 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Goal Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Trophy className="h-5 w-5" />
            <span>Goal Insights & Recommendations</span>
          </CardTitle>
          <CardDescription>AI-powered analysis of your goal progress and optimization suggestions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <div className="font-medium text-green-800 dark:text-green-200">Excellent Progress</div>
                  <div className="text-sm text-green-700 dark:text-green-300 mt-1">
                    Your debt payoff is 15% ahead of schedule. Consider redirecting extra funds to your emergency fund.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800">
              <div className="flex items-start space-x-3">
                <Target className="h-5 w-5 text-blue-600 mt-0.5" />
                <div>
                  <div className="font-medium text-blue-800 dark:text-blue-200">Optimization Opportunity</div>
                  <div className="text-sm text-blue-700 dark:text-blue-300 mt-1">
                    Increase your house down payment contribution by $100/month to reach your goal 3 months earlier.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
              <div className="flex items-start space-x-3">
                <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <div className="font-medium text-yellow-800 dark:text-yellow-200">Priority Adjustment</div>
                  <div className="text-sm text-yellow-700 dark:text-yellow-300 mt-1">
                    Consider prioritizing your emergency fund over vacation savings for better financial security.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 bg-purple-50 dark:bg-purple-950/20 rounded-lg border border-purple-200 dark:border-purple-800">
              <div className="flex items-start space-x-3">
                <TrendingUp className="h-5 w-5 text-purple-600 mt-0.5" />
                <div>
                  <div className="font-medium text-purple-800 dark:text-purple-200">Income Opportunity</div>
                  <div className="text-sm text-purple-700 dark:text-purple-300 mt-1">
                    Your variable income allows for flexible contributions. Save 50% of above-average months.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
