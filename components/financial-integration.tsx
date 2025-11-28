"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Smartphone, Shield, CheckCircle, AlertCircle, RefreshCw, Plus, Trash2, Eye, EyeOff, Lock } from "lucide-react"

interface ConnectedAccount {
  id: string
  name: string
  type: "checking" | "savings" | "credit" | "investment"
  institution: string
  balance: number
  lastSync: string
  status: "connected" | "error" | "syncing"
  autoSync: boolean
}

export function FinancialIntegration() {
  const [connectedAccounts, setConnectedAccounts] = useState<ConnectedAccount[]>([
    {
      id: "1",
      name: "Main Checking",
      type: "checking",
      institution: "Chase Bank",
      balance: 2450.32,
      lastSync: "2 minutes ago",
      status: "connected",
      autoSync: true,
    },
    {
      id: "2",
      name: "Savings Account",
      type: "savings",
      institution: "Chase Bank",
      balance: 8750.0,
      lastSync: "2 minutes ago",
      status: "connected",
      autoSync: true,
    },
    {
      id: "3",
      name: "Freedom Credit Card",
      type: "credit",
      institution: "Chase Bank",
      balance: -1240.5,
      lastSync: "5 minutes ago",
      status: "connected",
      autoSync: true,
    },
  ])

  const [showBalances, setShowBalances] = useState(true)
  const [isConnecting, setIsConnecting] = useState(false)

  const bankLogos = {
    "Chase Bank": "🏦",
    "Bank of America": "🏛️",
    "Wells Fargo": "🏪",
    Citi: "🏢",
    "Capital One": "💳",
  }

  const handleConnect = async (bankName: string) => {
    setIsConnecting(true)
    // Simulate connection process
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsConnecting(false)
  }

  const handleSync = async (accountId: string) => {
    setConnectedAccounts((accounts) =>
      accounts.map((account) => (account.id === accountId ? { ...account, status: "syncing" as const } : account)),
    )

    // Simulate sync
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setConnectedAccounts((accounts) =>
      accounts.map((account) =>
        account.id === accountId ? { ...account, status: "connected" as const, lastSync: "Just now" } : account,
      ),
    )
  }

  const toggleAutoSync = (accountId: string) => {
    setConnectedAccounts((accounts) =>
      accounts.map((account) => (account.id === accountId ? { ...account, autoSync: !account.autoSync } : account)),
    )
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle className="h-4 w-4 text-accent" />
      case "error":
        return <AlertCircle className="h-4 w-4 text-destructive" />
      case "syncing":
        return <RefreshCw className="h-4 w-4 text-primary animate-spin" />
      default:
        return null
    }
  }

  const formatBalance = (balance: number, type: string) => {
    const formatted = Math.abs(balance).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    })
    return type === "credit" ? `-${formatted}` : formatted
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Financial Accounts</h2>
          <p className="text-muted-foreground">
            Connect your accounts for personalized insights and automated tracking
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Label htmlFor="show-balances" className="text-sm">
            Show balances
          </Label>
          <Switch id="show-balances" checked={showBalances} onCheckedChange={setShowBalances} />
          {showBalances ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
        </div>
      </div>

      <Tabs defaultValue="accounts" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="accounts">Connected Accounts</TabsTrigger>
          <TabsTrigger value="connect">Add Account</TabsTrigger>
          <TabsTrigger value="security">Security & Privacy</TabsTrigger>
        </TabsList>

        <TabsContent value="accounts" className="space-y-4">
          {/* Account Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Assets</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">{showBalances ? "$11,200.32" : "••••••"}</div>
                <p className="text-xs text-muted-foreground">Across 2 accounts</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Total Debt</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">{showBalances ? "$1,240.50" : "••••••"}</div>
                <p className="text-xs text-muted-foreground">1 credit account</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Net Worth</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{showBalances ? "$9,959.82" : "••••••"}</div>
                <p className="text-xs text-muted-foreground">+$340 this month</p>
              </CardContent>
            </Card>
          </div>

          {/* Connected Accounts List */}
          <div className="space-y-4">
            {connectedAccounts.map((account) => (
              <Card key={account.id}>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">
                          {bankLogos[account.institution as keyof typeof bankLogos] || "🏦"}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold">{account.name}</h3>
                        <p className="text-sm text-muted-foreground">{account.institution}</p>
                        <div className="flex items-center space-x-2 mt-1">
                          {getStatusIcon(account.status)}
                          <span className="text-xs text-muted-foreground">Last synced {account.lastSync}</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-xl font-bold">
                        {showBalances ? formatBalance(account.balance, account.type) : "••••••"}
                      </div>
                      <Badge variant={account.type === "credit" ? "destructive" : "secondary"}>{account.type}</Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <Switch
                          checked={account.autoSync}
                          onCheckedChange={() => toggleAutoSync(account.id)}
                          size="sm"
                        />
                        <Label className="text-sm">Auto-sync</Label>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSync(account.id)}
                        disabled={account.status === "syncing"}
                      >
                        <RefreshCw className={`h-4 w-4 mr-2 ${account.status === "syncing" ? "animate-spin" : ""}`} />
                        Sync
                      </Button>
                      <Button variant="outline" size="sm">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="connect" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Connect New Account</CardTitle>
              <CardDescription>
                Add bank accounts, credit cards, and investment accounts to get comprehensive financial insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "Chase Bank", logo: "🏦", accounts: "12M+ accounts" },
                  { name: "Bank of America", logo: "🏛️", accounts: "8M+ accounts" },
                  { name: "Wells Fargo", logo: "🏪", accounts: "6M+ accounts" },
                  { name: "Citi", logo: "🏢", accounts: "4M+ accounts" },
                  { name: "Capital One", logo: "💳", accounts: "3M+ accounts" },
                  { name: "American Express", logo: "💎", accounts: "2M+ accounts" },
                ].map((bank) => (
                  <Card key={bank.name} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4 text-center">
                      <div className="text-4xl mb-2">{bank.logo}</div>
                      <h3 className="font-semibold mb-1">{bank.name}</h3>
                      <p className="text-xs text-muted-foreground mb-3">{bank.accounts}</p>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" className="w-full">
                            Connect
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Connect to {bank.name}</DialogTitle>
                            <DialogDescription>
                              Enter your {bank.name} credentials to securely connect your accounts
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <Label htmlFor="username">Username or Email</Label>
                              <Input id="username" placeholder="Enter your username" />
                            </div>
                            <div>
                              <Label htmlFor="password">Password</Label>
                              <Input id="password" type="password" placeholder="Enter your password" />
                            </div>
                            <div className="flex items-center space-x-2 p-3 bg-accent/10 rounded-lg">
                              <Shield className="h-5 w-5 text-accent" />
                              <div className="text-sm">
                                <p className="font-medium">Bank-level security</p>
                                <p className="text-muted-foreground">Your credentials are encrypted and never stored</p>
                              </div>
                            </div>
                            <Button className="w-full" onClick={() => handleConnect(bank.name)} disabled={isConnecting}>
                              {isConnecting ? (
                                <>
                                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                  Connecting...
                                </>
                              ) : (
                                <>
                                  <Lock className="h-4 w-4 mr-2" />
                                  Securely Connect
                                </>
                              )}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-8 p-6 bg-muted/50 rounded-lg">
                <h3 className="font-semibold mb-2 flex items-center">
                  <Smartphone className="h-5 w-5 mr-2" />
                  Manual Entry
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Don't see your bank? You can manually add account information and update balances yourself.
                </p>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Manual Account
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5" />
                <span>Security & Privacy</span>
              </CardTitle>
              <CardDescription>
                Your financial data is protected with industry-leading security measures
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Data Protection</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <div>
                        <p className="font-medium">256-bit SSL Encryption</p>
                        <p className="text-sm text-muted-foreground">Bank-level security for all data</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <div>
                        <p className="font-medium">Read-only Access</p>
                        <p className="text-sm text-muted-foreground">We can only view, never move money</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-accent" />
                      <div>
                        <p className="font-medium">SOC 2 Compliant</p>
                        <p className="text-sm text-muted-foreground">Audited security controls</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Privacy Controls</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Data Sharing</p>
                        <p className="text-sm text-muted-foreground">Share anonymized insights</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Marketing Communications</p>
                        <p className="text-sm text-muted-foreground">Receive product updates</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Usage Analytics</p>
                        <p className="text-sm text-muted-foreground">Help improve the app</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-destructive">Delete All Data</h3>
                    <p className="text-sm text-muted-foreground">
                      Permanently remove all your financial data from our servers
                    </p>
                  </div>
                  <Button variant="destructive" size="sm">
                    Delete Data
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
