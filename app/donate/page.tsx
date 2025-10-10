"use client"

import type React from "react"

import { useState } from "react"
import { CheckCircle2, CreditCard, Heart, Landmark, Wallet } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useToast } from "@/hooks/use-toast"

// Update the donate page to be more vibrant and joyful
export default function DonatePage() {
  const { toast } = useToast()
  const [donationAmount, setDonationAmount] = useState<string>("50")
  const [customAmount, setCustomAmount] = useState<string>("")
  const [donationType, setDonationType] = useState<string>("one-time")
  const [projectAllocation, setProjectAllocation] = useState<string>("general")

  const handleDonationSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Show success toast
    toast({
      title: "Donation Successful",
      description: "Thank you for your generous support!",
    })

    console.log({
      amount: customAmount || donationAmount,
      type: donationType,
      allocation: projectAllocation,
    })
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-confetti">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Support Our Mission</h1>
              <p className="max-w-[700px] text-white/80 md:text-xl/relaxed">
                Your donation helps us create sustainable change in communities around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="absolute inset-0 bg-pattern-bubbles opacity-10"></div>
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-start">
            {/* Donation Form */}
            <div>
              <Card className="border-none shadow-lg overflow-hidden rounded-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-yellow-500/20 z-0"></div>
                <CardHeader className="relative z-10">
                  <CardTitle className="text-2xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text">
                    Make a Donation
                  </CardTitle>
                  <CardDescription>
                    Your support makes our work possible. Choose an amount below or enter a custom amount.
                  </CardDescription>
                </CardHeader>
                <CardContent className="relative z-10">
                  <form onSubmit={handleDonationSubmit}>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label className="text-purple-700">Donation Type</Label>
                        <RadioGroup
                          defaultValue="one-time"
                          className="flex gap-4"
                          value={donationType}
                          onValueChange={setDonationType}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="one-time" id="one-time" className="text-purple-600" />
                            <Label htmlFor="one-time" className="cursor-pointer">
                              One-time
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="monthly" id="monthly" className="text-purple-600" />
                            <Label htmlFor="monthly" className="cursor-pointer">
                              Monthly
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="annual" id="annual" className="text-purple-600" />
                            <Label htmlFor="annual" className="cursor-pointer">
                              Annual
                            </Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-purple-700">Donation Amount</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {["25", "50", "100", "250", "500", "1000"].map((amount) => (
                            <Button
                              key={amount}
                              type="button"
                              variant={donationAmount === amount ? "default" : "outline"}
                              className={
                                donationAmount === amount
                                  ? "bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white border-none transform scale-110 shadow-md transition-all"
                                  : "border-purple-200 text-purple-700 hover:bg-purple-50 transition-all"
                              }
                              onClick={() => {
                                setDonationAmount(amount)
                                setCustomAmount("")
                              }}
                            >
                              ${amount}
                            </Button>
                          ))}
                        </div>
                        <div className="mt-2">
                          <Label htmlFor="custom-amount" className="text-purple-700">
                            Custom Amount
                          </Label>
                          <div className="relative mt-1">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">$</span>
                            <Input
                              id="custom-amount"
                              type="number"
                              min="1"
                              step="1"
                              placeholder="Enter amount"
                              className="pl-8 border-purple-200 focus:border-purple-500"
                              value={customAmount}
                              onChange={(e) => {
                                setCustomAmount(e.target.value)
                                setDonationAmount("")
                              }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="project-allocation" className="text-purple-700">
                          Allocate to Project (Optional)
                        </Label>
                        <Select value={projectAllocation} onValueChange={setProjectAllocation}>
                          <SelectTrigger id="project-allocation" className="border-purple-200 focus:border-purple-500">
                            <SelectValue placeholder="Select a project" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="general">General Fund</SelectItem>
                            <SelectItem value="water">Clean Water Initiative</SelectItem>
                            <SelectItem value="education">Education Empowerment</SelectItem>
                            <SelectItem value="agriculture">Sustainable Agriculture</SelectItem>
                            <SelectItem value="healthcare">Healthcare Access</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <Tabs defaultValue="card">
                        <TabsList className="grid w-full grid-cols-3 bg-purple-50">
                          <TabsTrigger
                            value="card"
                            className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-purple-700"
                          >
                            <CreditCard className="h-4 w-4" />
                            Card
                          </TabsTrigger>
                          <TabsTrigger
                            value="paypal"
                            className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-purple-700"
                          >
                            <Wallet className="h-4 w-4" />
                            PayPal
                          </TabsTrigger>
                          <TabsTrigger
                            value="bank"
                            className="flex items-center gap-2 data-[state=active]:bg-white data-[state=active]:text-purple-700"
                          >
                            <Landmark className="h-4 w-4" />
                            Bank
                          </TabsTrigger>
                        </TabsList>
                        <TabsContent value="card" className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="name" className="text-purple-700">
                                Cardholder Name
                              </Label>
                              <Input
                                id="name"
                                placeholder="John Doe"
                                required
                                className="border-purple-200 focus:border-purple-500"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="card-number" className="text-purple-700">
                                Card Number
                              </Label>
                              <Input
                                id="card-number"
                                placeholder="1234 5678 9012 3456"
                                required
                                className="border-purple-200 focus:border-purple-500"
                              />
                            </div>
                          </div>
                          <div className="grid grid-cols-3 gap-4">
                            <div className="space-y-2">
                              <Label htmlFor="expiry-month" className="text-purple-700">
                                Expiry Month
                              </Label>
                              <Select defaultValue="01">
                                <SelectTrigger id="expiry-month" className="border-purple-200 focus:border-purple-500">
                                  <SelectValue placeholder="Month" />
                                </SelectTrigger>
                                <SelectContent>
                                  {Array.from({ length: 12 }, (_, i) => {
                                    const month = (i + 1).toString().padStart(2, "0")
                                    return (
                                      <SelectItem key={month} value={month}>
                                        {month}
                                      </SelectItem>
                                    )
                                  })}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="expiry-year" className="text-purple-700">
                                Expiry Year
                              </Label>
                              <Select defaultValue="2023">
                                <SelectTrigger id="expiry-year" className="border-purple-200 focus:border-purple-500">
                                  <SelectValue placeholder="Year" />
                                </SelectTrigger>
                                <SelectContent>
                                  {Array.from({ length: 10 }, (_, i) => {
                                    const year = (new Date().getFullYear() + i).toString()
                                    return (
                                      <SelectItem key={year} value={year}>
                                        {year}
                                      </SelectItem>
                                    )
                                  })}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="cvc" className="text-purple-700">
                                CVC
                              </Label>
                              <Input
                                id="cvc"
                                placeholder="123"
                                required
                                className="border-purple-200 focus:border-purple-500"
                              />
                            </div>
                          </div>
                        </TabsContent>
                        <TabsContent value="paypal">
                          <div className="flex flex-col items-center justify-center space-y-4 py-6">
                            <Wallet className="h-12 w-12 text-blue-500" />
                            <p className="text-center text-gray-500">
                              You will be redirected to PayPal to complete your donation.
                            </p>
                          </div>
                        </TabsContent>
                        <TabsContent value="bank">
                          <div className="space-y-4">
                            <div className="space-y-2">
                              <Label htmlFor="account-name" className="text-purple-700">
                                Account Name
                              </Label>
                              <Input
                                id="account-name"
                                placeholder="John Doe"
                                required
                                className="border-purple-200 focus:border-purple-500"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="account-number" className="text-purple-700">
                                Account Number
                              </Label>
                              <Input
                                id="account-number"
                                placeholder="123456789"
                                required
                                className="border-purple-200 focus:border-purple-500"
                              />
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="routing-number" className="text-purple-700">
                                Routing Number
                              </Label>
                              <Input
                                id="routing-number"
                                placeholder="123456789"
                                required
                                className="border-purple-200 focus:border-purple-500"
                              />
                            </div>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </div>

                    <Button
                      type="submit"
                      className="w-full mt-6 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white border-none"
                    >
                      <Heart className="mr-2 h-4 w-4" />
                      Donate Now
                    </Button>
                  </form>
                </CardContent>
                <CardFooter className="flex flex-col items-center text-center text-sm text-gray-500 relative z-10">
                  <p>Your donation is tax-deductible to the extent allowed by law.</p>
                  <p>GreenImpact is a registered 501(c)(3) nonprofit organization.</p>
                </CardFooter>
              </Card>
            </div>

            {/* Impact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text">
                  Your Impact
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  Your donation directly supports our projects around the world. Here's how your contribution can make a
                  difference:
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { amount: "$25", impact: "Provides clean drinking water for a family for one month" },
                  { amount: "$50", impact: "Supplies educational materials for a classroom of students" },
                  { amount: "$100", impact: "Provides agricultural training for a small-scale farmer" },
                  { amount: "$250", impact: "Funds a mobile health clinic visit to a remote community" },
                  { amount: "$500", impact: "Installs a solar power system for a rural school" },
                  { amount: "$1,000", impact: "Funds the construction of a community well" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-4 p-4 rounded-2xl bg-white shadow-sm transform transition-transform hover:scale-105 hover:shadow-md border-l-4 border-purple-500"
                  >
                    <CheckCircle2 className="h-5 w-5 text-purple-500 mt-0.5" />
                    <div>
                      <h3 className="font-medium text-purple-700">{item.amount}</h3>
                      <p className="text-gray-500 dark:text-gray-400">{item.impact}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl border border-purple-100 shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-purple-700">Our Commitment to Transparency</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  We're committed to using your donation effectively and transparently. At least 85% of all donations go
                  directly to our programs, with the remainder covering essential administrative and fundraising costs.
                </p>
                <p className="text-gray-500 dark:text-gray-400">
                  Our annual reports and financial statements are available on our website, and we're happy to answer
                  any questions you may have about how your donation is used.
                </p>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-yellow-50 p-6 rounded-2xl border border-pink-100 shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-purple-700">Other Ways to Give</h3>
                <ul className="space-y-2 text-gray-500 dark:text-gray-400">
                  <li>• Corporate matching gifts</li>
                  <li>• Stock donations</li>
                  <li>• Planned giving and bequests</li>
                  <li>• Donor-advised funds</li>
                  <li>• In-kind donations</li>
                </ul>
                <p className="mt-4 text-gray-500 dark:text-gray-400">
                  For more information on these options, please contact our development team at
                  donations@greenimpact.org or call (555) 123-4567.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
