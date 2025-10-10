"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  MapPin,
  Phone,
  Clock,
  DollarSign,
  Star,
  Filter,
  ChevronDown,
  ExternalLink,
  Microscope,
  Pill,
  Stethoscope,
  ShoppingBag,
  Home,
  Car,
  Utensils,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function ServicesDirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedDistrict, setSelectedDistrict] = useState("all")
  const [priceRange, setPriceRange] = useState([0, 5000])
  const [showMap, setShowMap] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [sortBy, setSortBy] = useState("recommended")

  // Filter services based on active filters
  const filteredServices = services.filter((service) => {
    const matchesCategory = activeCategory === "all" || service.category === activeCategory
    const matchesDistrict = selectedDistrict === "all" || service.district === selectedDistrict
    const matchesPrice = service.priceRange.min >= priceRange[0] && service.priceRange.max <= priceRange[1]
    const matchesSearch =
      searchQuery === "" ||
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.address.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesDistrict && matchesPrice && matchesSearch
  })

  // Sort services based on selected sort option
  const sortedServices = [...filteredServices].sort((a, b) => {
    if (sortBy === "price-low") {
      return a.priceRange.min - b.priceRange.min
    } else if (sortBy === "price-high") {
      return b.priceRange.min - a.priceRange.min
    } else if (sortBy === "rating") {
      return b.rating - a.rating
    } else {
      // Default: recommended
      return b.recommended - a.recommended
    }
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
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Services Directory</h1>
              <p className="max-w-[700px] text-white/80 md:text-xl/relaxed">
                Find molecular labs and essential services to support your family's journey through pediatric cancer
                treatment.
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
                placeholder="Search services..."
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
              <Button
                variant="outline"
                className="flex items-center gap-2 border-amber-200 text-amber-700 hover:bg-amber-50"
                onClick={() => setShowMap(!showMap)}
              >
                <MapPin className="h-4 w-4" />
                {showMap ? "Hide Map" : "Show Map"}
              </Button>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px] border-amber-200 focus:border-amber-500">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Sort by</SelectLabel>
                    <SelectItem value="recommended">Recommended</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 p-4 border rounded-lg bg-amber-50/50 animate-in fade-in-80 slide-in-from-top-5">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <h3 className="text-sm font-medium text-amber-900">Service Category</h3>
                  <Tabs defaultValue={activeCategory} className="w-full" onValueChange={setActiveCategory}>
                    <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full h-auto">
                      <TabsTrigger
                        value="all"
                        className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        All
                      </TabsTrigger>
                      <TabsTrigger
                        value="lab"
                        className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        Molecular Labs
                      </TabsTrigger>
                      <TabsTrigger
                        value="pharmacy"
                        className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        Pharmacies
                      </TabsTrigger>
                      <TabsTrigger
                        value="medical"
                        className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        Medical Supplies
                      </TabsTrigger>
                      <TabsTrigger
                        value="clinic"
                        className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        Clinics
                      </TabsTrigger>
                      <TabsTrigger
                        value="accommodation"
                        className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        Accommodation
                      </TabsTrigger>
                      <TabsTrigger
                        value="transport"
                        className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        Transport
                      </TabsTrigger>
                      <TabsTrigger
                        value="food"
                        className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                      >
                        Food Services
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>
                </div>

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
                  <div className="flex justify-between">
                    <h3 className="text-sm font-medium text-amber-900">Price Range</h3>
                    <span className="text-sm text-amber-700">
                      ${priceRange[0]} - ${priceRange[1]}
                    </span>
                  </div>
                  <Slider
                    defaultValue={[0, 5000]}
                    max={5000}
                    step={100}
                    value={priceRange}
                    onValueChange={setPriceRange}
                    className="py-4"
                  />
                </div>
              </div>

              <div className="flex justify-end mt-4">
                <Button
                  variant="outline"
                  className="mr-2 border-amber-200 text-amber-700 hover:bg-amber-50"
                  onClick={() => {
                    setSearchQuery("")
                    setActiveCategory("all")
                    setSelectedDistrict("all")
                    setPriceRange([0, 5000])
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

      {/* Map View (conditionally rendered) */}
      {showMap && (
        <section className="w-full py-6 bg-gray-100 border-b">
          <div className="container px-4 md:px-6">
            <div className="relative rounded-xl overflow-hidden border shadow-md h-[400px] bg-white">
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-amber-300 mx-auto mb-2" />
                  <p className="text-gray-500">Interactive map would be displayed here</p>
                  <p className="text-sm text-gray-400">
                    Showing {filteredServices.length} services in the selected area
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Services Listing */}
      <section className="w-full py-12 md:py-24 bg-gradient-to-b from-white to-amber-50">
        <div className="container px-4 md:px-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold gradient-text">Available Services</h2>
            <p className="text-gray-500">
              Showing {sortedServices.length} of {services.length} services
            </p>
          </div>

          {sortedServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedServices.map((service) => (
                <Card
                  key={service.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow border-amber-100 group"
                >
                  <CardHeader className="p-0">
                    <div className="relative h-48 bg-amber-100">
                      <div className="absolute inset-0 flex items-center justify-center">
                        {getCategoryIcon(service.category, "h-16 w-16 text-amber-300")}
                      </div>
                      {service.recommended > 0 && (
                        <Badge className="absolute top-2 right-2 bg-amber-500 hover:bg-amber-600">Recommended</Badge>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                        <h3 className="text-xl font-bold text-white">{service.name}</h3>
                        <p className="text-white/80 text-sm">
                          {service.category === "lab" ? "Molecular Lab" : getCategoryLabel(service.category)}
                        </p>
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
                      <div className="flex items-start space-x-2">
                        <DollarSign className="h-4 w-4 text-amber-500 mt-1 flex-shrink-0" />
                        <p className="text-gray-700 text-sm">
                          ${service.priceRange.min} - ${service.priceRange.max}
                        </p>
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
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mx-auto w-24 h-24 rounded-full bg-amber-50 flex items-center justify-center mb-4">
                <Search className="h-12 w-12 text-amber-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No services found</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                We couldn't find any services matching your search criteria. Try adjusting your filters or search term.
              </p>
              <Button
                variant="outline"
                className="mt-4 border-amber-200 text-amber-700 hover:bg-amber-50"
                onClick={() => {
                  setSearchQuery("")
                  setActiveCategory("all")
                  setSelectedDistrict("all")
                  setPriceRange([0, 5000])
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Price List Section for Molecular Labs */}
      {activeCategory === "all" || activeCategory === "lab" ? (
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
                  {molecularTests.map((test) => (
                    <tr key={test.id} className="hover:bg-amber-50/50">
                      <td className="border border-amber-200 px-4 py-2 font-medium">{test.name}</td>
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
                <li>
                  Always confirm prices directly with the laboratory before scheduling tests, as rates may change.
                </li>
              </ul>
            </div>
          </div>
        </section>
      ) : null}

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
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Need Help Finding Services?</h2>
                <p className="text-white/80 md:text-xl">
                  Our patient support team can help you navigate these services, coordinate appointments, and even
                  negotiate special rates with our partner organizations.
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
    id: 4,
    name: "Precision Oncology Labs",
    category: "lab",
    description: "Focused on personalized medicine and targeted therapy selection.",
    address: "101 Innovation Ave, Tech District",
    district: "Tech District",
    phone: "(555) 456-7890",
    hours: "Mon-Fri: 8AM-5PM",
    website: "www.precisiononcology.com",
    priceRange: { min: 1000, max: 5000 },
    insuranceAccepted: true,
    rating: 4.7,
    reviewCount: 56,
    recommended: 2,
  },
  {
    id: 5,
    name: "Community Care Pharmacy",
    category: "pharmacy",
    description: "Full-service pharmacy with specialized oncology medications and compounding services.",
    address: "202 Main St, Downtown District",
    district: "Downtown",
    phone: "(555) 567-8901",
    hours: "Mon-Sat: 8AM-9PM, Sun: 10AM-6PM",
    website: "www.communitycarepharmacy.com",
    priceRange: { min: 10, max: 2000 },
    insuranceAccepted: true,
    rating: 4.6,
    reviewCount: 178,
    recommended: 2,
  },
  {
    id: 6,
    name: "MediPlus Pharmacy",
    category: "pharmacy",
    description: "Specializes in pediatric medications with home delivery options.",
    address: "303 Health Blvd, Westside District",
    district: "Westside",
    phone: "(555) 678-9012",
    hours: "Mon-Fri: 8AM-8PM, Sat-Sun: 9AM-5PM",
    website: "www.medipluspharmacy.com",
    priceRange: { min: 5, max: 1500 },
    insuranceAccepted: true,
    rating: 4.4,
    reviewCount: 142,
    recommended: 1,
  },
  {
    id: 7,
    name: "Medical Supply Center",
    category: "medical",
    description: "Comprehensive selection of medical supplies and equipment for home care.",
    address: "404 Healthcare Dr, Eastside District",
    district: "Eastside",
    phone: "(555) 789-0123",
    hours: "Mon-Fri: 9AM-6PM, Sat: 10AM-4PM",
    website: "www.medicalsupplycenter.com",
    priceRange: { min: 20, max: 2000 },
    insuranceAccepted: true,
    rating: 4.3,
    reviewCount: 95,
    recommended: 1,
  },
  {
    id: 8,
    name: "Comfort Care Medical Equipment",
    category: "medical",
    description:
      "Specialized in pediatric medical equipment with rental options and adjustable equipment for growing children.",
    address: "505 Support Lane, Northside District",
    district: "Northside",
    phone: "(555) 890-1234",
    hours: "Mon-Fri: 9AM-5PM",
    website: "www.comfortcaremedical.com",
    priceRange: { min: 50, max: 3000 },
    insuranceAccepted: true,
    rating: 4.5,
    reviewCount: 68,
    recommended: 0,
  },
  {
    id: 9,
    name: "Children's Specialty Clinic",
    category: "clinic",
    description: "Outpatient clinic specializing in pediatric oncology follow-up care.",
    address: "606 Healing Way, Midtown District",
    district: "Midtown",
    phone: "(555) 901-2345",
    hours: "Mon-Fri: 8AM-5PM",
    website: "www.childrensspecialtyclinic.org",
    priceRange: { min: 100, max: 500 },
    insuranceAccepted: true,
    rating: 4.9,
    reviewCount: 215,
    recommended: 3,
  },
  {
    id: 10,
    name: "Family Stay Suites",
    category: "accommodation",
    description: "Extended stay accommodations near major hospitals with family-friendly amenities.",
    address: "707 Comfort Ave, Downtown District",
    district: "Downtown",
    phone: "(555) 012-3456",
    hours: "24/7 Check-in",
    website: "www.familystaysuites.com",
    priceRange: { min: 80, max: 200 },
    insuranceAccepted: false,
    rating: 4.7,
    reviewCount: 132,
    recommended: 2,
  },
  {
    id: 11,
    name: "Hope House",
    category: "accommodation",
    description: "Non-profit accommodation for families of children receiving cancer treatment.",
    address: "808 Hope St, University District",
    district: "University",
    phone: "(555) 123-4567",
    hours: "24/7",
    website: "www.hopehouse.org",
    priceRange: { min: 0, max: 50 },
    insuranceAccepted: false,
    rating: 4.8,
    reviewCount: 187,
    recommended: 3,
  },
  {
    id: 12,
    name: "MediRide Transportation",
    category: "transport",
    description: "Non-emergency medical transportation with wheelchair accessibility.",
    address: "909 Transit Blvd, Southside District",
    district: "Southside",
    phone: "(555) 234-5678",
    hours: "Mon-Sun: 6AM-10PM",
    website: "www.mediride.com",
    priceRange: { min: 20, max: 100 },
    insuranceAccepted: true,
    rating: 4.4,
    reviewCount: 92,
    recommended: 1,
  },
  {
    id: 13,
    name: "Healing Meals",
    category: "food",
    description: "Meal delivery service specializing in nutritious options for pediatric cancer patients.",
    address: "1010 Nutrition Dr, Westside District",
    district: "Westside",
    phone: "(555) 345-6789",
    hours: "Mon-Fri: 8AM-6PM",
    website: "www.healingmeals.org",
    priceRange: { min: 10, max: 50 },
    insuranceAccepted: false,
    rating: 4.6,
    reviewCount: 76,
    recommended: 2,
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
  {
    id: 15,
    name: "24/7 Care Pharmacy",
    category: "pharmacy",
    description: "Round-the-clock pharmacy with specialized oncology medications.",
    address: "1212 Always Open St, Downtown District",
    district: "Downtown",
    phone: "(555) 567-8901",
    hours: "24/7",
    website: "www.247carepharmacy.com",
    priceRange: { min: 10, max: 2000 },
    insuranceAccepted: true,
    rating: 4.5,
    reviewCount: 103,
    recommended: 1,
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
    name: "Precision Oncology Labs",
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
