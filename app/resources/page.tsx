"use client"

import { useState } from "react"
import {
  Download,
  BookOpen,
  Heart,
  Users,
  Search,
  Filter,
  Microscope,
  Utensils,
  Brain,
  Activity,
  Calendar,
  ChevronDown,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")
  const [activeAudience, setActiveAudience] = useState("all")
  const [showResourceDetails, setShowResourceDetails] = useState<number | null>(null)

  const filteredResources = resources.filter((resource) => {
    // Filter by search term
    const matchesSearch =
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase())

    // Filter by category
    const matchesCategory = activeCategory === "all" || resource.category === activeCategory

    // Filter by audience
    const matchesAudience = activeAudience === "all" || resource.audience === activeAudience

    return matchesSearch && matchesCategory && matchesAudience
  })

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-100 to-yellow-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-dots">
          <div className="absolute top-1/4 -right-24 w-64 h-64 bg-yellow-300 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute bottom-1/4 -left-24 w-64 h-64 bg-amber-400 rounded-full opacity-10 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl text-amber-950">Free Resources</h1>
              <p className="max-w-[700px] text-amber-800 md:text-xl/relaxed">
                Download helpful guides, tools, and materials to support children with cancer and their caregivers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="absolute inset-0 bg-pattern-confetti opacity-10"></div>
        <div className="container px-4 md:px-6">
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm border border-amber-100">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search resources..."
                  className="pl-10 border-amber-200 focus:border-amber-500"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative group">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto flex items-center gap-2 border-sky-200 text-sky-700 hover:bg-sky-50"
                  onClick={() => {}}
                >
                  <Filter className="h-4 w-4" />
                  Filter by Category
                  <ChevronDown className="h-4 w-4 ml-2 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
                </Button>
                <div className="absolute left-0 top-full mt-1 w-64 bg-white rounded-md shadow-lg border border-sky-200 overflow-hidden z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top scale-95 group-hover:scale-100">
                  <div className="py-1">
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeCategory === "all" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveCategory("all")}
                    >
                      All Categories
                    </button>
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeCategory === "nutrition" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveCategory("nutrition")}
                    >
                      Nutrition
                    </button>
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeCategory === "pain-management" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveCategory("pain-management")}
                    >
                      Pain Management
                    </button>
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeCategory === "self-care" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveCategory("self-care")}
                    >
                      Self-Care
                    </button>
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeCategory === "education" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveCategory("education")}
                    >
                      Education
                    </button>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto flex items-center gap-2 border-sky-200 text-sky-700 hover:bg-sky-50"
                  onClick={() => {}}
                >
                  <Users className="h-4 w-4" />
                  For Who
                  <ChevronDown className="h-4 w-4 ml-2 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
                </Button>
                <div className="absolute left-0 top-full mt-1 w-64 bg-white rounded-md shadow-lg border border-sky-200 overflow-hidden z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top scale-95 group-hover:scale-100">
                  <div className="py-1">
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeAudience === "all" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveAudience("all")}
                    >
                      Everyone
                    </button>
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeAudience === "parents" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveAudience("parents")}
                    >
                      Parents & Caregivers
                    </button>
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeAudience === "healthcare" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveAudience("healthcare")}
                    >
                      Healthcare Professionals
                    </button>
                    <button
                      className={`block w-full text-left px-4 py-2 text-sm ${activeAudience === "children" ? "bg-sky-50 text-sky-700" : "text-gray-700 hover:bg-sky-50"}`}
                      onClick={() => setActiveAudience("children")}
                    >
                      Children
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs for resource categories */}
          <Tabs defaultValue="all" className="mb-8">
            <TabsList className="grid grid-cols-4 md:grid-cols-6 lg:w-[800px] mx-auto">
              <TabsTrigger value="all" onClick={() => setActiveCategory("all")}>
                All
              </TabsTrigger>
              <TabsTrigger value="nutrition" onClick={() => setActiveCategory("nutrition")}>
                Nutrition
              </TabsTrigger>
              <TabsTrigger value="pain-management" onClick={() => setActiveCategory("pain-management")}>
                Pain Management
              </TabsTrigger>
              <TabsTrigger value="self-care" onClick={() => setActiveCategory("self-care")}>
                Self-Care
              </TabsTrigger>
              <TabsTrigger value="education" onClick={() => setActiveCategory("education")}>
                Education
              </TabsTrigger>
              <TabsTrigger value="activities" onClick={() => setActiveCategory("activities")}>
                Activities
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Resources Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8">
            {filteredResources.length > 0 ? (
              filteredResources.map((resource) => (
                <div key={resource.id} className="group relative">
                  <div
                    className="flex flex-col h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-md transform hover:-translate-y-1 cursor-pointer"
                    onClick={() => setShowResourceDetails(resource.id)}
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-sky-50 to-indigo-50 flex items-center justify-center p-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-sky-100 to-indigo-100 opacity-50"></div>
                      <div className="relative z-10 flex flex-col items-center text-center">
                        <resource.icon className="h-16 w-16 text-indigo-500 mb-4" />
                        <h3 className="text-lg font-bold text-sky-900 mb-2">{resource.title}</h3>
                        <p className="text-sm text-gray-500 mb-4 line-clamp-3">{resource.description}</p>
                        <div className="mt-auto">
                          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white">
                            <Download className="mr-2 h-4 w-4" /> Download
                          </Button>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-white">
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>{resource.format}</span>
                        <span>{resource.pages} pages</span>
                      </div>
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-sky-50 text-sky-700 border-sky-200">
                          {resource.category}
                        </span>
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-indigo-50 text-indigo-700 border-indigo-200">
                          For {resource.audience}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="mx-auto w-24 h-24 rounded-full bg-sky-50 flex items-center justify-center mb-4">
                  <Search className="h-12 w-12 text-sky-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No resources found</h3>
                <p className="text-gray-500 max-w-md mx-auto">
                  We couldn't find any resources matching your search criteria. Try adjusting your filters or search
                  term.
                </p>
                <Button
                  variant="outline"
                  className="mt-4 border-sky-200 text-sky-700 hover:bg-sky-50"
                  onClick={() => {
                    setSearchTerm("")
                    setActiveCategory("all")
                    setActiveAudience("all")
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Resource Detail Modal */}
      {showResourceDetails !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-auto">
            <div className="p-6">
              {resources
                .filter((r) => r.id === showResourceDetails)
                .map((resource) => (
                  <div key={resource.id}>
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-4">
                        <div className="p-3 rounded-full bg-sky-100">
                          <resource.icon className="h-8 w-8 text-indigo-500" />
                        </div>
                        <h2 className="text-2xl font-bold text-sky-900">{resource.title}</h2>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full"
                        onClick={() => setShowResourceDetails(null)}
                      >
                        <ChevronDown className="h-6 w-6 rotate-180" />
                        <span className="sr-only">Close</span>
                      </Button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <div className="aspect-[3/4] bg-gradient-to-br from-sky-50 to-indigo-50 rounded-xl flex items-center justify-center mb-4">
                          <resource.icon className="h-24 w-24 text-indigo-500" />
                        </div>
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-sky-50 text-sky-700 border-sky-200">
                            {resource.category}
                          </span>
                          <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-indigo-50 text-indigo-700 border-indigo-200">
                            For {resource.audience}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                          <span>{resource.format}</span>
                          <span>{resource.pages} pages</span>
                        </div>
                        <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white">
                          <Download className="mr-2 h-4 w-4" /> Download Resource
                        </Button>
                      </div>

                      <div>
                        <h3 className="text-lg font-semibold text-sky-900 mb-2">About this resource</h3>
                        <p className="text-gray-700 mb-4">{resource.fullDescription || resource.description}</p>

                        <h3 className="text-lg font-semibold text-sky-900 mb-2">What's included</h3>
                        <ul className="list-disc pl-5 text-gray-700 mb-4">
                          {resource.contents?.map((item, index) => (
                            <li key={index} className="mb-1">
                              {item}
                            </li>
                          ))}
                        </ul>

                        <h3 className="text-lg font-semibold text-sky-900 mb-2">How to use</h3>
                        <p className="text-gray-700">{resource.howToUse}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Sample data for resources
const resources = [
  {
    id: 1,
    title: "Nutrition Guide for Children with Cancer",
    description: "Healthy food options to support children during treatment",
    fullDescription:
      "This comprehensive guide provides detailed information about nutrition for children undergoing cancer treatment. It includes food recommendations that can help manage treatment side effects, boost immunity, and maintain strength.",
    format: "PDF Guide",
    pages: 24,
    icon: Utensils,
    category: "nutrition",
    audience: "parents",
    contents: [
      "Understanding nutritional needs during treatment",
      "Foods that help with common side effects",
      "Sample meal plans and recipes",
      "Tips for encouraging eating during treatment",
      "When to consult a nutritionist",
    ],
    howToUse:
      "Review this guide with your healthcare team to develop a nutrition plan tailored to your child's specific needs and treatment protocol.",
  },
  {
    id: 2,
    title: "Pain Assessment Chart",
    description: "Visual scale to help children communicate pain levels",
    fullDescription:
      "This printable chart uses faces and simple scales to help children of different ages communicate their pain levels to caregivers and medical staff. It includes different assessment tools appropriate for various developmental stages.",
    format: "Printable Chart",
    pages: 2,
    icon: Activity,
    category: "pain-management",
    audience: "healthcare",
    contents: [
      "Face pain scale for young children",
      "Numerical rating scale for older children",
      "Body outline for pain location identification",
      "Pain diary template",
      "Instructions for healthcare providers",
    ],
    howToUse:
      "Print this chart and use it consistently to track pain levels. Bring completed pain diaries to medical appointments to help your healthcare team understand pain patterns.",
  },
  {
    id: 3,
    title: "Caregiver Self-Care Guide",
    description: "Tips for parents and caregivers to maintain their wellbeing",
    fullDescription:
      "This guide focuses on the importance of self-care for parents and caregivers of children with cancer. It provides practical strategies for managing stress, finding support, and maintaining physical and emotional health during challenging times.",
    format: "PDF Guide",
    pages: 18,
    icon: Heart,
    category: "self-care",
    audience: "parents",
    contents: [
      "Understanding caregiver stress and burnout",
      "Quick self-care activities for busy days",
      "Building your support network",
      "Managing emotions and grief",
      "Resources for additional support",
    ],
    howToUse:
      "Set aside time to read through this guide and identify a few self-care strategies that feel manageable. Start small and be consistent with your self-care practice.",
  },
  {
    id: 4,
    title: "Healthy Recipes Cookbook",
    description: "Kid-friendly recipes to support nutrition during treatment",
    fullDescription:
      "This cookbook contains over 30 recipes specifically designed to be appealing to children while providing important nutrients during cancer treatment. Recipes are categorized by common treatment side effects they may help address.",
    format: "PDF Cookbook",
    pages: 36,
    icon: BookOpen,
    category: "nutrition",
    audience: "parents",
    contents: [
      "High-calorie options for weight maintenance",
      "Soft foods for sore mouth/throat",
      "Recipes to help with nausea",
      "Easy-to-prepare meals for busy days",
      "Fun food presentation ideas",
    ],
    howToUse:
      "Browse through the recipes and involve your child in selecting ones that appeal to them. Adapt recipes as needed based on your child's preferences and any dietary restrictions from their medical team.",
  },
  {
    id: 5,
    title: "Understanding Pediatric Cancer",
    description: "Educational guide about childhood cancer types and treatments",
    fullDescription:
      "This comprehensive resource explains different types of pediatric cancers, common treatments, and what to expect during the cancer journey in child-friendly language.",
    format: "PDF Guide",
    pages: 42,
    icon: Microscope,
    category: "education",
    audience: "parents",
    contents: [
      "Overview of common childhood cancers",
      "Understanding diagnostic tests",
      "Treatment options explained",
      "Managing side effects",
      "Talking to your child about cancer",
    ],
    howToUse:
      "Use this guide as a reference throughout your child's treatment journey. Share appropriate sections with family members to help them understand what your child is experiencing.",
  },
  {
    id: 6,
    title: "Palliative Care Training Manual",
    description: "Comprehensive guide for healthcare professionals",
    fullDescription:
      "This training manual provides detailed information on pediatric palliative care approaches, pain management protocols, and communication strategies for healthcare professionals working with children with cancer.",
    format: "PDF Manual",
    pages: 86,
    icon: Users,
    category: "education",
    audience: "healthcare",
    contents: [
      "Principles of pediatric palliative care",
      "Pain assessment and management protocols",
      "Symptom management strategies",
      "Communication with children and families",
      "Ethical considerations in pediatric oncology",
    ],
    howToUse:
      "This manual can be used for self-study or as part of formal training programs. Review case studies and practice scenarios with colleagues to enhance learning.",
  },
  {
    id: 7,
    title: "Coping Skills for Children",
    description: "Activities to help children manage stress and anxiety",
    fullDescription:
      "This resource provides age-appropriate activities and exercises to help children develop coping skills for managing the emotional challenges of cancer diagnosis and treatment.",
    format: "PDF Activity Book",
    pages: 28,
    icon: Brain,
    category: "self-care",
    audience: "children",
    contents: [
      "Simple breathing exercises",
      "Guided imagery scripts",
      "Art therapy activities",
      "Emotion identification games",
      "Journaling prompts for older children",
    ],
    howToUse:
      "Introduce these activities gradually, choosing ones that match your child's interests and developmental level. Practice together initially, then encourage independent use of preferred techniques.",
  },
  {
    id: 8,
    title: "Treatment Calendar and Journal",
    description: "Printable calendar to track appointments and symptoms",
    fullDescription:
      "This printable resource helps families stay organized throughout treatment with calendars, medication trackers, symptom journals, and space for questions to ask the healthcare team.",
    format: "Printable PDF",
    pages: 32,
    icon: Calendar,
    category: "education",
    audience: "parents",
    contents: [
      "Monthly and weekly calendar templates",
      "Medication tracking sheets",
      "Symptom journal pages",
      "Important contact information sheets",
      "Question prompts for medical appointments",
    ],
    howToUse:
      "Print the sections you find most useful and keep them in a binder to bring to appointments. Update regularly and share relevant information with your healthcare team.",
  },
]
