"use client"

import { useState } from "react"
import Link from "next/link"
import { Microscope, Search, Filter, MapPin, Phone, Clock, Star, ExternalLink, ChevronDown } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function MolecularLabsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedDistrict, setSelectedDistrict] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [sortBy, setSortBy] = useState("recommended")
  const [showFilters, setShowFilters] = useState(false)
  const [selectedTest, setSelectedTest] = useState<number | null>(null)

  // Filter labs based on search query and district
  const filteredLabs = labServices.filter((lab) => {
    const service = services.find((s) => s.name === lab.name)
    if (!service) return false

    const matchesDistrict = selectedDistrict === "all" || service.district === selectedDistrict
    const matchesSearch =
      searchQuery === "" ||
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesDistrict && matchesSearch
  })

  // Get unique districts for filter dropdown
  const districts = Array.from(new Set(services.map((service) => service.district)))

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-dots">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Molecular Labs Directory</h1>
              <p className="max-w-[700px] text-white/80 md:text-xl/relaxed">
                Find and compare molecular labs for pediatric cancer testing and diagnostics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="w-full py-8 bg-white border-b">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative w-full md:w-auto md:flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search labs..."
                className="pl-10 border-amber-200 focus:border-amber-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Button
                variant="outline"
                className="flex items-center gap-2 border-amber-200 text-amber-700 hover:bg-amber-50"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="h-4 w-4" />
                Filters
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${showFilters ? "rotate-180" : ""}`}
                />
              </Button>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] border-amber-200 focus:border-amber-500">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recommended">Recommended</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 p-4 border rounded-lg bg-amber-50/50 animate-in fade-in-80 slide-in-from-top-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-amber-900">District</h3>
                  <Select value={selectedDistrict} onValueChange={setSelectedDistrict}>
                    <SelectTrigger className="w-full border-amber-200 focus:border-amber-500">
                      <SelectValue placeholder="Select district" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Districts</SelectItem>
                      {districts.map((district) => (
                        <SelectItem key={district} value={district}>
                          {district}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-amber-900">Test Type</h3>
                  <Select
                    value={selectedTest ? selectedTest.toString() : "all"}
                    onValueChange={(value) => setSelectedTest(value === "all" ? null : Number.parseInt(value))}
                  >
                    <SelectTrigger className="w-full border-amber-200 focus:border-amber-500">
                      <SelectValue placeholder="Select test type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Tests</SelectItem>
                      {molecularTests.map((test) => (
                        <SelectItem key={test.id} value={test.id.toString()}>
                          {test.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <Button
                  variant="outline"
                  className="mr-2 border-amber-200 text-amber-700 hover:bg-amber-50"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedDistrict("all")
                    setSelectedTest(null)
                  }}
                >
                  Reset Filters
                </Button>
                <Button
                  className="bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white border-none"
                  onClick={() => setShowFilters(false)}
                >
                  Apply Filters
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Labs Listing */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-b from-white to-amber-50">
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold gradient-text">Molecular Labs</h2>
            <p className="text-gray-500">
              Showing {filteredLabs.length} of {labServices.length} labs
            </p>
          </div>

          {filteredLabs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLabs.map((lab) => {
                const service = services.find((s) => s.name === lab.name)
                if (!service) return null

                return (
                  <Card
                    key={lab.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow border-amber-100 group"
                  >
                    <CardHeader className="p-0">
                      <div className="relative h-48 bg-amber-100">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Microscope className="h-16 w-16 text-amber-300" />
                        </div>
                        {service.recommended > 0 && (
                          <Badge className="absolute top-2 right-2 bg-amber-500 hover:bg-amber-600">Recommended</Badge>
                        )}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                          <h3 className="text-xl font-bold text-white">{service.name}</h3>
                          <p className="text-white/80 text-sm">Molecular Lab</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="p-4">
                      <div className="space-y-2">
                        <div className="flex items-start space-x-2">
                          <MapPin className="h-4 w-4 text-amber-500 mt-1 flex-shrink-0" />
                          <p className="text-gray-700 text-sm">{service.address}</p>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Phone className="h-4 w-4 text-amber-500 mt-1 flex-shrink-0" />
                          <p className="text-gray-700 text-sm">{service.phone}</p>
                        </div>
                        <div className="flex items-start space-x-2">
                          <Clock className="h-4 w-4 text-amber-500 mt-1 flex-shrink-0" />
                          <p className="text-gray-700 text-sm">{service.hours}</p>
                        </div>
                        <div className="flex items-center space-x-1 mt-2">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < service.rating ? "text-amber-400 fill-amber-400" : "text-gray-300"
                              }`}
                            />
                          ))}
                          <span className="text-sm text-gray-500 ml-1">({service.reviewCount} reviews)</span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="p-4 pt-0 flex justify-between items-center">
                      <div>
                        {service.insuranceAccepted && (
                          <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">
                            Insurance Accepted
                          </Badge>
                        )}
                      </div>
                      <Link href={`/services-directory/${service.id}`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-1 text-amber-700 hover:text-amber-900 hover:bg-amber-100 group-hover:bg-amber-100 transition-colors"
                        >
                          View Details
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mx-auto w-24 h-24 rounded-full bg-amber-50 flex items-center justify-center mb-4">
                <Search className="h-12 w-12 text-amber-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No labs found</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                We couldn't find any molecular labs matching your search criteria. Try adjusting your filters or search
                term.
              </p>
              <Button
                variant="outline"
                className="mt-4 border-amber-200 text-amber-700 hover:bg-amber-50"
                onClick={() => {
                  setSearchQuery("")
                  setSelectedDistrict("all")
                  setSelectedTest(null)
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Price List Section */}
      <section className="w-full py-12 md:py-24 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl gradient-text">
                Molecular Lab Test Price List
              </h2>
              <p className="max-w-[700px] text-gray-500 md:text-xl/relaxed">
                Compare prices for common molecular tests across different laboratories in our city.
              </p>
            </div>
          </div>

          <div className="mb-6">
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="w-full justify-start h-auto">
                <TabsTrigger
                  value="all"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                  onClick={() => setSelectedTest(null)}
                >
                  All Tests
                </TabsTrigger>
                <TabsTrigger
                  value="ngs"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                  onClick={() => setSelectedTest(1)}
                >
                  NGS Panel
                </TabsTrigger>
                <TabsTrigger
                  value="exome"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                  onClick={() => setSelectedTest(2)}
                >
                  Exome Sequencing
                </TabsTrigger>
                <TabsTrigger
                  value="liquid"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                  onClick={() => setSelectedTest(3)}
                >
                  Liquid Biopsy
                </TabsTrigger>
                <TabsTrigger
                  value="mrd"
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                  onClick={() => setSelectedTest(7)}
                >
                  MRD Testing
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-amber-50">
                  <th className="border border-amber-200 px-4 py-2 text-left text-amber-900">Test Name</th>
                  {labServices.map((lab) => (
                    <th key={lab.id} className="border border-amber-200 px-4 py-2 text-amber-900">
                      {lab.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {molecularTests
                  .filter((test) => selectedTest === null || test.id === selectedTest)
                  .map((test) => (
                    <tr key={test.id} className="hover:bg-amber-50/50">
                      <td className="border border-amber-200 px-4 py-2 font-medium">
                        <div>{test.name}</div>
                        <div className="text-sm text-gray-500">{test.description}</div>
                      </td>
                      {labServices.map((lab) => {
                        const price = lab.tests.find((t) => t.testId === test.id)?.price || "N/A"
                        return (
                          <td key={`${test.id}-${lab.id}`} className="border border-amber-200 px-4 py-2 text-center">
                            {price !== "N/A" ? `$${price}` : "Not available"}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 p-4 bg-amber-50 rounded-lg border border-amber-200">
            <h3 className="text-lg font-bold text-amber-900 mb-2">Important Notes:</h3>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>Prices may vary based on insurance coverage and special discounts.</li>
              <li>Some labs offer package deals for multiple tests.</li>
              <li>
                Our organization has negotiated special rates with some labs - please contact our patient support team
                for details.
              </li>
              <li>Always confirm prices directly with the laboratory before scheduling tests, as rates may change.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Support Section */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-r from-amber-500 to-yellow-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-zigzag">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Need Help Finding a Lab?</h2>
                <p className="text-white/80 md:text-xl">
                  Our patient support team can help you navigate lab services, coordinate appointments, and even
                  negotiate special rates with our partner laboratories.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row mt-4">
                <Link href="/contact">
                  <Button className="bg-white text-amber-600 hover:bg-gray-100 font-bold">Contact Support Team</Button>
                </Link>
                <Link href="/resources">
                  <Button variant="outline" className="text-white border-white hover:bg-white/20">
                    View Resources
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-white/20 blur-sm"></div>
              <img
                src="/placeholder.svg?height=550&width=750"
                alt="Patient support team helping a family"
                className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full shadow-lg"
                width={550}
                height={310}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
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
  {
    id: 14,
    name: "Quick Results Lab",
    category: "lab",
    description: "Fast turnaround molecular testing with same-day results for urgent cases.",
    address: "1111 Express Lane, Tech District",
    district: "Tech District",
    phone: "(555) 456-7890",
    hours: "Mon-Sat: 7AM-8PM",
    website: "www.quickresultslab.com",
    priceRange: { min: 700, max: 4000 },
    insuranceAccepted: true,
    rating: 4.2,
    reviewCount: 45,
    recommended: 0,
  },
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
  {
    id: 3,
    name: "City General Hospital Lab",
    tests: [
      { testId: 1, price: 1100 },
      { testId: 2, price: 2300 },
      { testId: 3, price: 1700 },
      { testId: 4, price: 900 },
      { testId: 5, price: 2800 },
      { testId: 6, price: 1400 },
      { testId: 7, price: 2000 },
    ],
  },
  {
    id: 4,
    name: "Quick Results Lab",
    tests: [
      { testId: 1, price: 1800 },
      { testId: 2, price: 3000 },
      { testId: 3, price: 2200 },
      { testId: 4, price: 1200 },
      { testId: 5, price: 4000 },
      { testId: 6, price: 1900 },
      { testId: 7, price: 2700 },
    ],
  },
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
