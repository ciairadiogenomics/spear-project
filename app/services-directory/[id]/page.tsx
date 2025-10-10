"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  MapPin,
  Phone,
  Clock,
  Globe,
  DollarSign,
  Star,
  Check,
  Calendar,
  Microscope,
  Pill,
  Stethoscope,
  ShoppingBag,
  Home,
  Car,
  Utensils,
  Mail,
  Share2,
  Heart,
  Printer,
  ChevronDown,
  ArrowRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function ServiceDetailPage({ params }: { params: { id: string } }) {
  const serviceId = Number.parseInt(params.id)
  const service = services.find((s) => s.id === serviceId)
  const [showAllReviews, setShowAllReviews] = useState(false)

  if (!service) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-2xl font-bold text-amber-700 mb-4">Service Not Found</h1>
        <p className="text-gray-500 mb-6">The service you're looking for doesn't exist or has been removed.</p>
        <Link href="/services-directory">
          <Button className="bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Services Directory
          </Button>
        </Link>
      </div>
    )
  }

  // Get lab-specific data if this is a lab
  const labData = service.category === "lab" ? labServices.find((lab) => lab.name === service.name) : null

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-dots">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <Link href="/services-directory" className="flex items-center text-sm text-white/80 hover:text-white mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Services Directory
          </Link>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-400/20 text-white border-amber-400/30">
                  {service.category === "lab" ? "Molecular Lab" : getCategoryLabel(service.category)}
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">{service.name}</h1>
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${i < service.rating ? "text-amber-200 fill-amber-200" : "text-white/30"}`}
                    />
                  ))}
                  <span className="ml-2 text-white/90">
                    {service.rating} ({service.reviewCount} reviews)
                  </span>
                </div>
              </div>
              <p className="text-white/80 md:text-lg">{service.description}</p>
              <div className="flex flex-wrap gap-4 mt-4">
                <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                  <MapPin className="h-4 w-4 text-amber-200" />
                  <span>{service.address}</span>
                </div>
                <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                  <Phone className="h-4 w-4 text-amber-200" />
                  <span>{service.phone}</span>
                </div>
                <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                  <Clock className="h-4 w-4 text-amber-200" />
                  <span>{service.hours}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button className="bg-white text-amber-600 hover:bg-gray-100">
                  <Phone className="mr-2 h-4 w-4" /> Call Now
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white/20">
                  <Calendar className="mr-2 h-4 w-4" /> Schedule Visit
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white/20 rounded-full p-2">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white/20 rounded-full p-2">
                  <Share2 className="h-4 w-4" />
                </Button>
                <Button variant="outline" className="border-white text-white hover:bg-white/20 rounded-full p-2">
                  <Printer className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 blur-sm"></div>
              <div className="relative aspect-video overflow-hidden rounded-xl bg-amber-100 flex items-center justify-center shadow-lg">
                {getCategoryIcon(service.category, "h-32 w-32 text-amber-300")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Details */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
            <div className="lg:col-span-2">
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start border-b rounded-none h-auto p-0">
                  <TabsTrigger
                    value="overview"
                    className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
                  >
                    Overview
                  </TabsTrigger>
                  {service.category === "lab" && (
                    <TabsTrigger
                      value="tests"
                      className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
                    >
                      Available Tests
                    </TabsTrigger>
                  )}
                  <TabsTrigger
                    value="reviews"
                    className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
                  >
                    Reviews
                  </TabsTrigger>
                  <TabsTrigger
                    value="insurance"
                    className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
                  >
                    Insurance
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="pt-6">
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold gradient-text">About {service.name}</h2>
                    <p className="text-gray-700">
                      {service.fullDescription ||
                        `${service.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                      <Card className="border-amber-100">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg text-amber-700">Services Offered</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {service.category === "lab" && (
                              <>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Molecular diagnostic testing</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Genetic profiling for cancer</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Personalized medicine analysis</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Treatment response monitoring</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Research collaboration opportunities</span>
                                </li>
                              </>
                            )}
                            {service.category === "pharmacy" && (
                              <>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Prescription filling</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Specialized oncology medications</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Compounding services</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Medication counseling</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Home delivery options</span>
                                </li>
                              </>
                            )}
                            {service.category === "medical" && (
                              <>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Medical equipment sales</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Equipment rental</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Home care supplies</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Equipment maintenance</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Delivery and setup</span>
                                </li>
                              </>
                            )}
                            {service.category === "clinic" && (
                              <>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Outpatient consultations</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Follow-up care</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Symptom management</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Care coordination</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Survivorship programs</span>
                                </li>
                              </>
                            )}
                            {service.category === "accommodation" && (
                              <>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Extended stay accommodations</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Family-friendly amenities</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Proximity to medical facilities</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Support services</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Flexible booking options</span>
                                </li>
                              </>
                            )}
                          </ul>
                        </CardContent>
                      </Card>

                      <Card className="border-amber-100">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg text-amber-700">Facilities & Amenities</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            {service.category === "lab" && (
                              <>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>State-of-the-art laboratory equipment</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Comfortable waiting area</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Child-friendly blood draw rooms</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Online results portal</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Free parking</span>
                                </li>
                              </>
                            )}
                            {service.category === "pharmacy" && (
                              <>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Private consultation area</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Drive-through window</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Online refill system</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Text notifications</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Accessible entrance and facilities</span>
                                </li>
                              </>
                            )}
                            {service.category === "medical" && (
                              <>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Equipment showroom</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Fitting rooms</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Equipment demonstration area</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Repair workshop</span>
                                </li>
                                <li className="flex items-start">
                                  <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                                  <span>Accessible entrance and facilities</span>
                                </li>
                              </>
                            )}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="mt-8">
                      <h3 className="text-xl font-bold text-amber-700 mb-4">Location & Directions</h3>
                      <div className="relative rounded-xl overflow-hidden border shadow-md h-[300px] bg-white">
                        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                          <div className="text-center">
                            <MapPin className="h-12 w-12 text-amber-300 mx-auto mb-2" />
                            <p className="text-gray-500">Map would be displayed here</p>
                            <p className="text-sm text-gray-400">{service.address}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                {service.category === "lab" && (
                  <TabsContent value="tests" className="pt-6">
                    <div className="space-y-6">
                      <h2 className="text-2xl font-bold gradient-text">Available Tests</h2>
                      <p className="text-gray-700">
                        Below is a list of molecular tests available at {service.name}. Please note that some tests may
                        require a doctor's referral, and processing times may vary.
                      </p>

                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr className="bg-amber-50">
                              <th className="border border-amber-200 px-4 py-2 text-left text-amber-900">Test Name</th>
                              <th className="border border-amber-200 px-4 py-2 text-amber-900">Price</th>
                              <th className="border border-amber-200 px-4 py-2 text-amber-900">Processing Time</th>
                              <th className="border border-amber-200 px-4 py-2 text-amber-900">Insurance Coverage</th>
                            </tr>
                          </thead>
                          <tbody>
                            {labData &&
                              labData.tests.map((labTest) => {
                                const test = molecularTests.find((t) => t.id === labTest.testId)
                                return test ? (
                                  <tr key={test.id} className="hover:bg-amber-50/50">
                                    <td className="border border-amber-200 px-4 py-2">
                                      <div className="font-medium">{test.name}</div>
                                      <div className="text-sm text-gray-500">{test.description}</div>
                                    </td>
                                    <td className="border border-amber-200 px-4 py-2 text-center">${labTest.price}</td>
                                    <td className="border border-amber-200 px-4 py-2 text-center">
                                      {getProcessingTime(test.id)}
                                    </td>
                                    <td className="border border-amber-200 px-4 py-2 text-center">
                                      {service.insuranceAccepted ? (
                                        <span className="inline-flex items-center text-green-600">
                                          <Check className="h-4 w-4 mr-1" /> Usually Covered
                                        </span>
                                      ) : (
                                        <span className="inline-flex items-center text-amber-600">
                                          <Check className="h-4 w-4 mr-1" /> Partial Coverage
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                ) : null
                              })}
                          </tbody>
                        </table>
                      </div>

                      <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                        <h3 className="text-lg font-bold text-amber-900 mb-2">Test Information</h3>
                        <ul className="list-disc pl-5 space-y-1 text-gray-700">
                          <li>All tests require an appointment or doctor's referral.</li>
                          <li>Fasting may be required for some tests - please check when scheduling.</li>
                          <li>
                            Results are available through our secure online portal or can be sent directly to your
                            healthcare provider.
                          </li>
                          <li>Special pricing may be available for patients referred through our organization.</li>
                          <li>Payment plans are available for tests not covered by insurance.</li>
                        </ul>
                      </div>
                    </div>
                  </TabsContent>
                )}

                <TabsContent value="reviews" className="pt-6">
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold gradient-text">Customer Reviews</h2>

                    <div className="flex flex-col md:flex-row gap-6 mb-8">
                      <div className="bg-amber-50 p-6 rounded-xl border border-amber-100 md:w-1/3">
                        <div className="text-center">
                          <div className="text-5xl font-bold text-amber-700 mb-2">{service.rating}</div>
                          <div className="flex items-center justify-center space-x-1 mb-2">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-6 w-6 ${i < service.rating ? "text-amber-400 fill-amber-400" : "text-gray-300"}`}
                              />
                            ))}
                          </div>
                          <p className="text-gray-500">Based on {service.reviewCount} reviews</p>
                        </div>

                        <div className="mt-6 space-y-2">
                          <div className="flex items-center">
                            <span className="text-sm w-12">5 stars</span>
                            <div className="flex-1 h-2 mx-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="bg-amber-400 h-full rounded-full" style={{ width: "70%" }}></div>
                            </div>
                            <span className="text-sm w-12 text-right">70%</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm w-12">4 stars</span>
                            <div className="flex-1 h-2 mx-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="bg-amber-400 h-full rounded-full" style={{ width: "20%" }}></div>
                            </div>
                            <span className="text-sm w-12 text-right">20%</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm w-12">3 stars</span>
                            <div className="flex-1 h-2 mx-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="bg-amber-400 h-full rounded-full" style={{ width: "7%" }}></div>
                            </div>
                            <span className="text-sm w-12 text-right">7%</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm w-12">2 stars</span>
                            <div className="flex-1 h-2 mx-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="bg-amber-400 h-full rounded-full" style={{ width: "2%" }}></div>
                            </div>
                            <span className="text-sm w-12 text-right">2%</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm w-12">1 star</span>
                            <div className="flex-1 h-2 mx-2 bg-gray-200 rounded-full overflow-hidden">
                              <div className="bg-amber-400 h-full rounded-full" style={{ width: "1%" }}></div>
                            </div>
                            <span className="text-sm w-12 text-right">1%</span>
                          </div>
                        </div>
                      </div>

                      <div className="md:w-2/3">
                        <div className="space-y-6">
                          {sampleReviews.slice(0, showAllReviews ? sampleReviews.length : 3).map((review, index) => (
                            <div key={index} className="border-b border-gray-200 pb-6 last:border-0">
                              <div className="flex justify-between items-start mb-2">
                                <div>
                                  <h3 className="font-bold text-gray-900">{review.name}</h3>
                                  <div className="flex items-center space-x-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <Star
                                        key={i}
                                        className={`h-4 w-4 ${i < review.rating ? "text-amber-400 fill-amber-400" : "text-gray-300"}`}
                                      />
                                    ))}
                                    <span className="text-sm text-gray-500 ml-2">{review.date}</span>
                                  </div>
                                </div>
                                {review.verified && (
                                  <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                                    Verified Visit
                                  </Badge>
                                )}
                              </div>
                              <p className="text-gray-700">{review.comment}</p>
                            </div>
                          ))}
                        </div>

                        {sampleReviews.length > 3 && (
                          <Button
                            variant="outline"
                            className="mt-4 border-amber-200 text-amber-700 hover:bg-amber-50"
                            onClick={() => setShowAllReviews(!showAllReviews)}
                          >
                            {showAllReviews ? "Show Less" : `Show All ${sampleReviews.length} Reviews`}
                            <ChevronDown
                              className={`ml-2 h-4 w-4 transition-transform duration-200 ${showAllReviews ? "rotate-180" : ""}`}
                            />
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="insurance" className="pt-6">
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold gradient-text">Insurance & Payment Information</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card className="border-amber-100">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg text-amber-700">Accepted Insurance Plans</CardTitle>
                        </CardHeader>
                        <CardContent>
                          {service.insuranceAccepted ? (
                            <div className="space-y-4">
                              <p className="text-gray-700">
                                {service.name} accepts most major insurance plans. Please contact your insurance
                                provider to verify coverage for specific services.
                              </p>
                              <div className="grid grid-cols-2 gap-2">
                                <div className="flex items-center space-x-2">
                                  <Check className="h-5 w-5 text-green-500" />
                                  <span>Blue Cross Blue Shield</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Check className="h-5 w-5 text-green-500" />
                                  <span>Aetna</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Check className="h-5 w-5 text-green-500" />
                                  <span>Cigna</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Check className="h-5 w-5 text-green-500" />
                                  <span>UnitedHealthcare</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Check className="h-5 w-5 text-green-500" />
                                  <span>Medicare</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Check className="h-5 w-5 text-green-500" />
                                  <span>Medicaid</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Check className="h-5 w-5 text-green-500" />
                                  <span>Humana</span>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <Check className="h-5 w-5 text-green-500" />
                                  <span>Kaiser Permanente</span>
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div>
                              <p className="text-gray-700 mb-4">
                                {service.name} does not directly accept insurance plans. However, you may be able to
                                submit for reimbursement from your insurance provider.
                              </p>
                              <div className="flex items-center space-x-2 text-amber-700">
                                <Info className="h-5 w-5" />
                                <span>We can provide detailed receipts for insurance submission.</span>
                              </div>
                            </div>
                          )}
                        </CardContent>
                      </Card>

                      <Card className="border-amber-100">
                        <CardHeader className="pb-2">
                          <CardTitle className="text-lg text-amber-700">Payment Options</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-2">
                            <li className="flex items-start">
                              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                              <span>Credit/Debit Cards (Visa, Mastercard, American Express, Discover)</span>
                            </li>
                            <li className="flex items-start">
                              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                              <span>Cash</span>
                            </li>
                            <li className="flex items-start">
                              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                              <span>Health Savings Account (HSA)</span>
                            </li>
                            <li className="flex items-start">
                              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                              <span>Flexible Spending Account (FSA)</span>
                            </li>
                            <li className="flex items-start">
                              <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5" />
                              <span>Payment plans available for qualifying services</span>
                            </li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-200">
                      <h3 className="text-lg font-bold text-amber-900 mb-2">Financial Assistance</h3>
                      <p className="text-gray-700 mb-4">
                        We understand that medical expenses can be challenging. {service.name} offers several options
                        for financial assistance:
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-gray-700">
                        <li>Sliding scale fees based on income</li>
                        <li>Payment plans with 0% interest</li>
                        <li>Charity care program for qualifying patients</li>
                        <li>Discounts for patients referred through Hope & Healing</li>
                      </ul>
                      <Button className="mt-4 bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white border-none">
                        Inquire About Financial Assistance
                      </Button>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <div className="space-y-6">
              <Card className="border-amber-100">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-amber-700">Contact Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-amber-700">Address</h4>
                        <p className="text-gray-700">{service.address}</p>
                        <p className="text-gray-700">{service.district} District</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Phone className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-amber-700">Phone</h4>
                        <p className="text-gray-700">{service.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Globe className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-amber-700">Website</h4>
                        <p className="text-gray-700">{service.website}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Mail className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-amber-700">Email</h4>
                        <p className="text-gray-700">info@{service.website.replace("www.", "")}</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-amber-500 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-amber-700">Hours</h4>
                        <p className="text-gray-700">{service.hours}</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-amber-100">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-amber-700">Price Range</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-2 mb-4">
                    <DollarSign className="h-5 w-5 text-amber-500" />
                    <span className="text-lg font-medium text-gray-700">
                      ${service.priceRange.min} - ${service.priceRange.max}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Prices may vary based on specific services, insurance coverage, and special discounts.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-amber-100">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg text-amber-700">Special Offers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 bg-green-50 border border-green-100 rounded-lg">
                      <h4 className="font-medium text-green-700 flex items-center">
                        <Check className="h-4 w-4 mr-2" /> Hope & Healing Discount
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        Families referred through Hope & Healing receive a 15% discount on services.
                      </p>
                    </div>

                    <div className="p-3 bg-amber-50 border border-amber-100 rounded-lg">
                      <h4 className="font-medium text-amber-700 flex items-center">
                        <Check className="h-4 w-4 mr-2" /> First-Time Patient Offer
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">
                        New patients receive a complimentary consultation and resource kit.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button className="w-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white border-none">
                Schedule an Appointment
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Services */}
      <section className="w-full py-12 md:py-24 bg-white">
        <div className="container px-4 md:px-6">
          <h2 className="text-2xl font-bold gradient-text mb-8">Similar Services Nearby</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services
              .filter((s) => s.id !== service.id && s.category === service.category && s.district === service.district)
              .slice(0, 3)
              .map((similarService) => (
                <Link href={`/services-directory/${similarService.id}`} key={similarService.id} className="group">
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow border-amber-100">
                    <CardHeader className="p-0">
                      <div className="relative h-40 bg-amber-100">
                        <div className="absolute inset-0 flex items-center justify-center">
                          {getCategoryIcon(similarService.category, "h-16 w-16 text-amber-300")}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                          <h3 className="text-lg font-bold text-white">{similarService.name}</h3>
                          <div className="flex items-center space-x-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`h-3 w-3 ${i < similarService.rating ? "text-amber-200 fill-amber-200" : "text-white/30"}`}
                              />
                            ))}
                            <span className="text-xs text-white/80 ml-1">{similarService.rating}</span>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="flex items-start space-x-2">
                          <MapPin className="h-4 w-4 text-amber-500 mt-1 flex-shrink-0" />
                          <p className="text-gray-700 text-sm">{similarService.address}</p>
                        </div>
                        <div className="flex items-start space-x-2">
                          <DollarSign className="h-4 w-4 text-amber-500 mt-1 flex-shrink-0" />
                          <p className="text-gray-700 text-sm">
                            ${similarService.priceRange.min} - ${similarService.priceRange.max}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full gap-1 text-amber-700 hover:text-amber-900 hover:bg-amber-100 group-hover:bg-amber-100 transition-colors"
                      >
                        View Details
                        <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardFooter>
                  </Card>
                </Link>
              ))}
          </div>

          <div className="flex justify-center mt-8">
            <Link href="/services-directory">
              <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50">
                View All Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

// Helper function to get category icon
function getCategoryIcon(category: string, className = "h-6 w-6") {
  const icons: Record<string, React.ReactNode> = {
    lab: <Microscope className={className} />,
    pharmacy: <Pill className={className} />,
    medical: <ShoppingBag className={className} />,
    clinic: <Stethoscope className={className} />,
    accommodation: <Home className={className} />,
    transport: <Car className={className} />,
    food: <Utensils className={className} />,
  }
  return icons[category] || <Microscope className={className} />
}

// Helper function to get category label
function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    lab: "Molecular Lab",
    pharmacy: "Pharmacy",
    medical: "Medical Supplies",
    clinic: "Clinic",
    accommodation: "Accommodation",
    transport: "Transportation",
    food: "Food Service",
  }
  return labels[category] || category
}

// Helper function to get processing time
function getProcessingTime(testId: number): string {
  const processingTimes: Record<number, string> = {
    1: "3-5 business days",
    2: "7-10 business days",
    3: "2-3 business days",
    4: "1-2 business days",
    5: "5-7 business days",
    6: "3-5 business days",
    7: "5-7 business days",
  }
  return processingTimes[testId] || "3-5 business days"
}

// Sample data for services
const services = [
  {
    id: 1,
    name: "Central Molecular Diagnostics",
    category: "lab",
    description: "Comprehensive molecular testing for cancer diagnosis and treatment planning.",
    address: "123 Medical Center Blvd, Downtown District",
    district: "Downtown",
    phone: "(555) 123-4567",
    hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-1PM",
    website: "www.centralmolecular.com",
    priceRange: { min: 500, max: 3000 },
    insuranceAccepted: true,
    rating: 4.8,
    reviewCount: 124,
    recommended: 2,
  },
  {
    id: 2,
    name: "Advanced Genomic Testing Lab",
    category: "lab",
    description: "Specialized in next-generation sequencing and genetic profiling for pediatric cancers.",
    address: "456 Research Park Dr, University District",
    district: "University",
    phone: "(555) 234-5678",
    hours: "Mon-Fri: 7AM-7PM",
    website: "www.advancedgenomics.org",
    priceRange: { min: 800, max: 4500 },
    insuranceAccepted: true,
    rating: 4.9,
    reviewCount: 87,
    recommended: 3,
  },
  {
    id: 3,
    name: "City General Hospital Lab",
    category: "lab",
    description: "Hospital-based molecular diagnostics with integrated care coordination.",
    address: "789 Hospital Way, Midtown District",
    district: "Midtown",
    phone: "(555) 345-6789",
    hours: "24/7",
    website: "www.citygeneral.org/lab",
    priceRange: { min: 600, max: 3500 },
    insuranceAccepted: true,
    rating: 4.5,
    reviewCount: 203,
    recommended: 1,
  },
  // Additional services data would be here
]

// Sample data for molecular labs
const labServices = [
  {
    id: 1,
    name: "Central Molecular Diagnostics",
    tests: [
      { testId: 1, price: 1200 },
      { testId: 2, price: 2500 },
      { testId: 3, price: 1800 },
      { testId: 4, price: 950 },
      { testId: 5, price: 3000 },
      { testId: 6, price: 1500 },
      { testId: 7, price: 2200 },
    ],
  },
  {
    id: 2,
    name: "Advanced Genomic Testing Lab",
    tests: [
      { testId: 1, price: 1500 },
      { testId: 2, price: 2800 },
      { testId: 3, price: 2000 },
      { testId: 4, price: 1100 },
      { testId: 5, price: 3500 },
      { testId: 6, price: 1700 },
      { testId: 7, price: 2500 },
    ],
  },
  // Additional lab data would be here
]

// Sample data for molecular tests
const molecularTests = [
  {
    id: 1,
    name: "Next-Generation Sequencing (NGS) Panel - Pediatric Cancer",
    description: "Comprehensive genomic profiling for pediatric cancers",
  },
  {
    id: 2,
    name: "Whole Exome Sequencing",
    description: "Analysis of all protein-coding regions in the genome",
  },
  {
    id: 3,
    name: "Liquid Biopsy - Circulating Tumor DNA",
    description: "Non-invasive detection of tumor DNA in blood",
  },
  {
    id: 4,
    name: "Fluorescence In Situ Hybridization (FISH)",
    description: "Detection of specific DNA sequences or chromosomal abnormalities",
  },
  {
    id: 5,
    name: "RNA Sequencing",
    description: "Analysis of gene expression patterns",
  },
  {
    id: 6,
    name: "Pharmacogenomic Testing",
    description: "Analysis of genetic variations affecting drug response",
  },
  {
    id: 7,
    name: "Minimal Residual Disease (MRD) Testing",
    description: "Detection of small numbers of cancer cells after treatment",
  },
]

// Sample reviews data
const sampleReviews = [
  {
    name: "Jennifer M.",
    rating: 5,
    date: "March 15, 2023",
    comment:
      "Excellent service and very child-friendly environment. The staff was incredibly patient with my son and made the testing process as comfortable as possible. Results were delivered promptly and the doctor took time to explain everything thoroughly.",
    verified: true,
  },
  {
    name: "Michael T.",
    rating: 4,
    date: "February 3, 2023",
    comment:
      "Very professional staff and clean facility. The testing process was efficient and well-organized. We received results within the promised timeframe. The only reason for 4 stars instead of 5 is that the parking situation is a bit challenging during peak hours.",
    verified: true,
  },
  {
    name: "Sarah K.",
    rating: 5,
    date: "January 20, 2023",
    comment:
      "Cannot recommend this lab enough! They were able to accommodate our urgent testing needs and provided results faster than expected. The genetic counselor they connected us with was incredibly knowledgeable and compassionate. They made a difficult time much easier for our family.",
    verified: true,
  },
  {
    name: "Robert J.",
    rating: 3,
    date: "December 12, 2022",
    comment:
      "The testing itself was high quality and the medical staff was excellent. However, there were some billing issues that took multiple calls to resolve. Make sure to verify insurance coverage before proceeding with tests.",
    verified: false,
  },
  {
    name: "Lisa P.",
    rating: 5,
    date: "November 5, 2022",
    comment:
      "The staff here is amazing with children. They have a special way of making the kids feel comfortable during what could otherwise be a scary experience. The play area in the waiting room is well-stocked, and they even have small rewards for the children after their tests.",
    verified: true,
  },
]

// Helper component for Info icon
function Info({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
}
