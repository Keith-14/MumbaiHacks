"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle, Upload, Zap, Target } from "lucide-react"

export function QuickActionsBar() {
  return (
    <div className="sticky bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-background/80 backdrop-blur-sm border-t z-40">
      <div className="container mx-auto">
        <div className="flex items-center gap-3 flex-wrap sm:flex-nowrap">
          <span className="text-sm font-medium text-muted-foreground">Quick Actions:</span>
          <Button size="sm" className="bg-primary hover:bg-primary/90 gap-2">
            <MessageCircle className="h-4 w-4" />
            Ask Coach
          </Button>
          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
            <Upload className="h-4 w-4" />
            Upload CSV
          </Button>
          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
            <Zap className="h-4 w-4" />
            Add Rule
          </Button>
          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
            <Target className="h-4 w-4" />
            Set Goal
          </Button>
        </div>
      </div>
    </div>
  )
}
