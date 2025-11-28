"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { ArrowRight, ArrowLeft, DollarSign, TrendingUp, Target, Brain } from "lucide-react"

interface OnboardingFlowProps {
  onComplete: () => void
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    name: "",
    employmentType: "",
    monthlyIncome: "",
    incomeVariability: "",
    financialGoals: [] as string[],
    currentChallenges: [] as string[],
    riskTolerance: "",
    savingsAmount: "",
  })

  const steps = [
    { title: "Welcome", icon: Brain },
    { title: "Personal Info", icon: DollarSign },
    { title: "Income Details", icon: TrendingUp },
    { title: "Goals & Challenges", icon: Target },
  ]

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const updateFormData = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleArrayField = (field: "financialGoals" | "currentChallenges", value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].includes(value) ? prev[field].filter((item) => item !== value) : [...prev[field], value],
    }))
  }

  const progress = ((currentStep + 1) / steps.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-card to-background flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-card-foreground">FinanceAI Coach</h1>
            <span className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {steps.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between mt-2">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <div
                  key={step.title}
                  className={`flex items-center space-x-2 ${
                    index <= currentStep ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-xs hidden sm:inline">{step.title}</span>
                </div>
              )
            })}
          </div>
        </div>

        <Card className="shadow-lg">
          <CardContent className="p-8">
            {currentStep === 0 && (
              <div className="text-center space-y-6">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <Brain className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-3xl mb-4">Welcome to Your AI Financial Coach</CardTitle>
                  <CardDescription className="text-lg leading-relaxed">
                    I'm here to help you make smarter financial decisions by learning from your unique spending
                    patterns, income variability, and personal goals. Let's get started with a few questions to
                    personalize your experience.
                  </CardDescription>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                  <div className="text-center p-4 bg-accent/10 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-accent mx-auto mb-2" />
                    <h3 className="font-semibold">Adaptive Learning</h3>
                    <p className="text-sm text-muted-foreground">Learns from your behavior</p>
                  </div>
                  <div className="text-center p-4 bg-accent/10 rounded-lg">
                    <Target className="h-6 w-6 text-accent mx-auto mb-2" />
                    <h3 className="font-semibold">Personalized Goals</h3>
                    <p className="text-sm text-muted-foreground">Tailored to your situation</p>
                  </div>
                  <div className="text-center p-4 bg-accent/10 rounded-lg">
                    <DollarSign className="h-6 w-6 text-accent mx-auto mb-2" />
                    <h3 className="font-semibold">Income Flexibility</h3>
                    <p className="text-sm text-muted-foreground">Works with variable income</p>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="space-y-6">
                <div>
                  <CardTitle className="text-2xl mb-2">Tell me about yourself</CardTitle>
                  <CardDescription>
                    This helps me understand your financial context and provide better guidance.
                  </CardDescription>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">What should I call you?</Label>
                    <Input
                      id="name"
                      placeholder="Your first name"
                      value={formData.name}
                      onChange={(e) => updateFormData("name", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="employment">What best describes your work situation?</Label>
                    <Select
                      value={formData.employmentType}
                      onValueChange={(value) => updateFormData("employmentType", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select your employment type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="gig-worker">Gig Worker (Uber, DoorDash, etc.)</SelectItem>
                        <SelectItem value="freelancer">Freelancer/Contractor</SelectItem>
                        <SelectItem value="part-time">Part-time Employee</SelectItem>
                        <SelectItem value="full-time">Full-time Employee</SelectItem>
                        <SelectItem value="self-employed">Self-employed/Business Owner</SelectItem>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="unemployed">Currently Unemployed</SelectItem>
                        <SelectItem value="retired">Retired</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="savings">Current savings amount (optional)</Label>
                    <Input
                      id="savings"
                      placeholder="$0"
                      value={formData.savingsAmount}
                      onChange={(e) => updateFormData("savingsAmount", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div>
                  <CardTitle className="text-2xl mb-2">Income Details</CardTitle>
                  <CardDescription>
                    Understanding your income helps me create realistic budgets and savings plans.
                  </CardDescription>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="income">Average monthly income</Label>
                    <Input
                      id="income"
                      placeholder="$3,000"
                      value={formData.monthlyIncome}
                      onChange={(e) => updateFormData("monthlyIncome", e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="variability">How variable is your income?</Label>
                    <Select
                      value={formData.incomeVariability}
                      onValueChange={(value) => updateFormData("incomeVariability", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select income variability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="very-stable">Very Stable (same amount each month)</SelectItem>
                        <SelectItem value="mostly-stable">Mostly Stable (small variations)</SelectItem>
                        <SelectItem value="somewhat-variable">Somewhat Variable (20-40% variation)</SelectItem>
                        <SelectItem value="highly-variable">Highly Variable (40%+ variation)</SelectItem>
                        <SelectItem value="unpredictable">Unpredictable (feast or famine)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="risk">Risk tolerance for investments</Label>
                    <Select
                      value={formData.riskTolerance}
                      onValueChange={(value) => updateFormData("riskTolerance", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select risk tolerance" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="conservative">Conservative (safety first)</SelectItem>
                        <SelectItem value="moderate">Moderate (balanced approach)</SelectItem>
                        <SelectItem value="aggressive">Aggressive (higher risk, higher reward)</SelectItem>
                        <SelectItem value="unsure">I'm not sure</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-6">
                <div>
                  <CardTitle className="text-2xl mb-2">Goals & Challenges</CardTitle>
                  <CardDescription>Let me know what you want to achieve and what's holding you back.</CardDescription>
                </div>

                <div className="space-y-6">
                  <div>
                    <Label className="text-base font-semibold">
                      What are your main financial goals? (Select all that apply)
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                      {[
                        "Build emergency fund",
                        "Pay off debt",
                        "Save for a house",
                        "Increase income",
                        "Invest for retirement",
                        "Start a business",
                        "Improve credit score",
                        "Budget better",
                      ].map((goal) => (
                        <div key={goal} className="flex items-center space-x-2">
                          <Checkbox
                            id={goal}
                            checked={formData.financialGoals.includes(goal)}
                            onCheckedChange={() => toggleArrayField("financialGoals", goal)}
                          />
                          <Label htmlFor={goal} className="text-sm">
                            {goal}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label className="text-base font-semibold">
                      What are your biggest financial challenges? (Select all that apply)
                    </Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                      {[
                        "Irregular income",
                        "Overspending",
                        "No emergency fund",
                        "High debt payments",
                        "Lack of financial knowledge",
                        "Difficulty saving",
                        "Unexpected expenses",
                        "Low credit score",
                      ].map((challenge) => (
                        <div key={challenge} className="flex items-center space-x-2">
                          <Checkbox
                            id={challenge}
                            checked={formData.currentChallenges.includes(challenge)}
                            onCheckedChange={() => toggleArrayField("currentChallenges", challenge)}
                          />
                          <Label htmlFor={challenge} className="text-sm">
                            {challenge}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 0}
                className="flex items-center space-x-2 bg-transparent"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </Button>

              <Button onClick={handleNext} className="flex items-center space-x-2">
                <span>{currentStep === steps.length - 1 ? "Get Started" : "Next"}</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
