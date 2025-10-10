"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Filter, Heart, Share2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ProjectsPage() {
  const [showMoreFilters, setShowMoreFilters] = useState(false)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-zigzag">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Our Projects</h1>
              <p className="max-w-[700px] text-white/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Explore our initiatives making a positive impact in communities around the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="absolute inset-0 bg-pattern-bubbles opacity-10"></div>
        <div className="container px-4 md:px-6">
          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-4 rounded-2xl shadow-sm">
            <div className="flex-1">
              <Input placeholder="Search projects..." className="border-amber-200 focus:border-amber-500" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative group">
                <Select>
                  <SelectTrigger className="w-full sm:w-[180px] border-amber-200 focus:border-amber-500 group-hover:border-amber-500 transition-colors">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="border-amber-200 animate-in fade-in-80 zoom-in-95 data-[state=open]:animate-in">
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="water">Water & Sanitation</SelectItem>
                    <SelectItem value="education">Education</SelectItem>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="environment">Environment</SelectItem>
                  </SelectContent>
                </Select>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300"></div>
              </div>
              <div className="relative group">
                <Select>
                  <SelectTrigger className="w-full sm:w-[180px] border-amber-200 focus:border-amber-500 group-hover:border-amber-500 transition-colors">
                    <SelectValue placeholder="Region" />
                  </SelectTrigger>
                  <SelectContent className="border-amber-200 animate-in fade-in-80 zoom-in-95 data-[state=open]:animate-in">
                    <SelectItem value="all">All Regions</SelectItem>
                    <SelectItem value="africa">Africa</SelectItem>
                    <SelectItem value="asia">Asia</SelectItem>
                    <SelectItem value="latinamerica">Latin America</SelectItem>
                    <SelectItem value="europe">Europe</SelectItem>
                    <SelectItem value="northamerica">North America</SelectItem>
                  </SelectContent>
                </Select>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-amber-500 group-hover:w-full transition-all duration-300"></div>
              </div>
              <div className="relative group">
                <Button
                  variant="outline"
                  className="flex items-center gap-2 border-amber-500 text-amber-700 hover:bg-amber-50 group-hover:shadow-md transition-all"
                  onClick={() => setShowMoreFilters(!showMoreFilters)}
                >
                  <Filter className="h-4 w-4" />
                  More Filters
                </Button>
                {showMoreFilters && (
                  <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-amber-100 p-4 z-50 animate-in fade-in-80 zoom-in-95">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-amber-700">Status</Label>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="active"
                              className="rounded text-amber-500 focus:ring-amber-500"
                            />
                            <Label htmlFor="active" className="text-sm">
                              Active
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="completed"
                              className="rounded text-amber-500 focus:ring-amber-500"
                            />
                            <Label htmlFor="completed" className="text-sm">
                              Completed
                            </Label>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label className="text-amber-700">Impact Size</Label>
                        <div className="grid grid-cols-1 gap-2">
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" id="small" className="rounded text-amber-500 focus:ring-amber-500" />
                            <Label htmlFor="small" className="text-sm">
                              Small (&lt; 1,000 people)
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              id="medium"
                              className="rounded text-amber-500 focus:ring-amber-500"
                            />
                            <Label htmlFor="medium" className="text-sm">
                              Medium (1,000-10,000 people)
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <input type="checkbox" id="large" className="rounded text-amber-500 focus:ring-amber-500" />
                            <Label htmlFor="large" className="text-sm">
                              Large (&gt; 10,000 people)
                            </Label>
                          </div>
                        </div>
                      </div>
                      <Button className="w-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white border-none">
                        Apply Filters
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Link href={`/projects/${project.slug}`} key={project.id} className="group">
                <div className="flex flex-col h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-lg transform transition-transform hover:-translate-y-1">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="object-cover w-full h-full transition-transform group-hover:scale-105"
                      width={400}
                      height={225}
                    />
                    {project.status === "Active" && (
                      <div className="absolute top-2 right-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Active
                      </div>
                    )}
                    {project.status === "Completed" && (
                      <div className="absolute top-2 right-2 bg-gradient-to-r from-gray-500 to-slate-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                        Completed
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out flex justify-between items-center">
                      <p className="text-sm font-medium">View Project Details</p>
                      <div className="flex gap-2">
                        <button className="bg-white/20 hover:bg-white/40 p-1.5 rounded-full backdrop-blur-sm transition-colors">
                          <Heart className="h-4 w-4" />
                        </button>
                        <button className="bg-white/20 hover:bg-white/40 p-1.5 rounded-full backdrop-blur-sm transition-colors">
                          <Share2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2 p-4 flex-1">
                    <h3 className="text-xl font-bold">{project.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 line-clamp-3">{project.description}</p>
                    <div className="flex items-center pt-2 mt-auto">
                      <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border-amber-200">
                        {project.category}
                      </span>
                      <span className="text-sm text-gray-500 dark:text-gray-400 ml-auto">{project.location}</span>
                    </div>
                  </div>
                  <div className="p-4 border-t flex justify-between items-center bg-gradient-to-r from-amber-50 to-yellow-50">
                    <div className="text-sm">
                      <span className="font-medium">Impact:</span> {project.impact}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="gap-1 text-amber-700 hover:text-amber-900 hover:bg-amber-100 group-hover:bg-amber-100 transition-colors"
                    >
                      Details{" "}
                      <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination - Updated to match the golden color scheme */}
          <div className="flex justify-center mt-8">
            <nav className="flex items-center gap-1">
              <Button variant="outline" size="icon" disabled className="border-amber-200">
                <span className="sr-only">Previous</span>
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
                  className="h-4 w-4"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="bg-gradient-to-r from-amber-500 to-yellow-400 text-white hover:from-amber-600 hover:to-yellow-500 border-none"
              >
                1
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-200 hover:border-amber-500 hover:text-amber-700"
              >
                2
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-200 hover:border-amber-500 hover:text-amber-700"
              >
                3
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-200 hover:border-amber-500 hover:text-amber-700"
              >
                4
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="border-amber-200 hover:border-amber-500 hover:text-amber-700"
              >
                5
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="border-amber-200 hover:border-amber-500 hover:text-amber-700"
              >
                <span className="sr-only">Next</span>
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
                  className="h-4 w-4"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Button>
            </nav>
          </div>
        </div>
      </section>
    </div>
  )
}

// Sample data - replace with your actual projects
const projects = [
  {
    id: 1,
    slug: "clean-water-initiative",
    title: "Clean Water Initiative",
    description:
      "Providing access to clean drinking water in rural communities through sustainable well construction and water purification systems.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Water & Sanitation",
    location: "East Africa",
    status: "Active",
    impact: "10,000+ people",
  },
  {
    id: 2,
    slug: "education-empowerment",
    title: "Education Empowerment",
    description:
      "Building schools and providing educational resources to underserved communities to create opportunities for children.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Education",
    location: "South Asia",
    status: "Active",
    impact: "5,000+ students",
  },
  {
    id: 3,
    slug: "sustainable-agriculture",
    title: "Sustainable Agriculture",
    description:
      "Training farmers in sustainable agricultural practices to improve food security and economic stability in rural areas.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Agriculture",
    location: "Latin America",
    status: "Active",
    impact: "500+ farmers",
  },
  {
    id: 4,
    slug: "healthcare-access",
    title: "Healthcare Access",
    description:
      "Improving access to quality healthcare services in remote communities through mobile clinics and healthcare worker training.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Healthcare",
    location: "West Africa",
    status: "Active",
    impact: "15,000+ patients",
  },
  {
    id: 5,
    slug: "renewable-energy",
    title: "Renewable Energy Solutions",
    description:
      "Implementing solar power systems in off-grid communities to provide sustainable electricity for homes, schools, and healthcare facilities.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Environment",
    location: "Southeast Asia",
    status: "Active",
    impact: "20+ communities",
  },
  {
    id: 6,
    slug: "womens-empowerment",
    title: "Women's Empowerment Program",
    description:
      "Supporting women entrepreneurs through microfinance, skills training, and mentorship to foster economic independence.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Economic Development",
    location: "South America",
    status: "Completed",
    impact: "1,000+ women",
  },
  {
    id: 7,
    slug: "disaster-relief",
    title: "Disaster Relief & Preparedness",
    description:
      "Providing emergency assistance to communities affected by natural disasters and implementing preparedness programs to build resilience.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Humanitarian Aid",
    location: "Caribbean",
    status: "Active",
    impact: "5,000+ families",
  },
  {
    id: 8,
    slug: "youth-leadership",
    title: "Youth Leadership Academy",
    description:
      "Developing the next generation of community leaders through education, mentorship, and civic engagement programs.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Education",
    location: "North America",
    status: "Active",
    impact: "250+ youth",
  },
  {
    id: 9,
    slug: "conservation-initiative",
    title: "Forest Conservation Initiative",
    description:
      "Protecting biodiversity and combating deforestation through community-based conservation efforts and sustainable land management.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Environment",
    location: "Central Africa",
    status: "Completed",
    impact: "10,000+ hectares",
  },
]
