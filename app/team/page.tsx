"use client"

import { useState } from "react"
import Link from "next/link"
import { Mail, Phone, ArrowRight, Search } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"

export default function TeamPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all")
  const [searchQuery, setSearchQuery] = useState<string>("")

  // Filter team members based on active category and search query
  const filteredTeamMembers = teamMembers.filter((member) => {
    const matchesCategory = activeCategory === "all" || member.category === activeCategory
    const matchesSearch =
      searchQuery === "" ||
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.bio.toLowerCase().includes(searchQuery.toLowerCase())

    return matchesCategory && matchesSearch
  })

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
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">Our Team</h1>
              <p className="max-w-[700px] text-white/80 md:text-xl/relaxed">
                Meet the dedicated professionals who make our mission possible through their expertise, compassion, and
                commitment to children with cancer and their families.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Members Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="absolute inset-0 bg-pattern-bubbles opacity-10"></div>
        <div className="container px-4 md:px-6">
          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8 items-center">
            <div className="relative w-full md:w-auto md:flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <Input
                placeholder="Search team members..."
                className="pl-10 border-amber-200 focus:border-amber-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Tabs defaultValue="all" className="w-full md:w-auto">
              <TabsList className="grid grid-cols-2 md:grid-cols-5 w-full md:w-auto">
                <TabsTrigger
                  value="all"
                  onClick={() => setActiveCategory("all")}
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                >
                  All
                </TabsTrigger>
                <TabsTrigger
                  value="doctors"
                  onClick={() => setActiveCategory("doctors")}
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                >
                  Doctors
                </TabsTrigger>
                <TabsTrigger
                  value="nurses"
                  onClick={() => setActiveCategory("nurses")}
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                >
                  Nurses
                </TabsTrigger>
                <TabsTrigger
                  value="supportive"
                  onClick={() => setActiveCategory("supportive")}
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                >
                  Supportive Care
                </TabsTrigger>
                <TabsTrigger
                  value="administrative"
                  onClick={() => setActiveCategory("administrative")}
                  className="data-[state=active]:bg-amber-500 data-[state=active]:text-white"
                >
                  Administrative
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Team Members Grid */}
          {filteredTeamMembers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTeamMembers.map((member) => (
                <div key={member.id} className="group">
                  <div className="flex flex-col h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-lg transform transition-transform hover:-translate-y-1">
                    <div className="relative p-6 flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <img
                          src={member.image || "/placeholder.svg?height=150&width=150"}
                          alt={member.name}
                          className="relative rounded-full w-32 h-32 object-cover z-10"
                        />
                      </div>
                      <h3 className="text-xl font-bold text-amber-900">{member.name}</h3>
                      <p className="text-amber-600 font-medium">{member.role}</p>
                      <div className="mt-2 mb-4">
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border-amber-200">
                          {getCategoryLabel(member.category)}
                        </span>
                        {member.specialties &&
                          member.specialties.map((specialty, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border-amber-200 ml-1 mt-1"
                            >
                              {specialty}
                            </span>
                          ))}
                      </div>
                      <p className="text-gray-500 text-sm line-clamp-3 mb-4">{member.bio}</p>
                      <div className="flex gap-2 mt-auto">
                        {member.email && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-amber-200 text-amber-700 hover:bg-amber-50"
                          >
                            <Mail className="h-4 w-4 mr-1" /> Email
                          </Button>
                        )}
                        {member.phone && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-amber-200 text-amber-700 hover:bg-amber-50"
                          >
                            <Phone className="h-4 w-4 mr-1" /> Call
                          </Button>
                        )}
                      </div>
                    </div>
                    <div className="p-4 border-t bg-gradient-to-r from-amber-50 to-yellow-50">
                      <Link href={`/team/${member.id}`}>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full gap-1 text-amber-700 hover:text-amber-900 hover:bg-amber-100 group-hover:bg-amber-100 transition-colors"
                        >
                          View Full Profile
                          <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="mx-auto w-24 h-24 rounded-full bg-amber-50 flex items-center justify-center mb-4">
                <Search className="h-12 w-12 text-amber-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No team members found</h3>
              <p className="text-gray-500 max-w-md mx-auto">
                We couldn't find any team members matching your search criteria. Try adjusting your filters or search
                term.
              </p>
              <Button
                variant="outline"
                className="mt-4 border-amber-200 text-amber-700 hover:bg-amber-50"
                onClick={() => {
                  setSearchQuery("")
                  setActiveCategory("all")
                }}
              >
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Join Our Team Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 to-yellow-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-zigzag">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Join Our Team</h2>
                <p className="text-white/80 md:text-xl">
                  We're always looking for passionate professionals to join our mission of supporting children with
                  cancer and their families.
                </p>
                <ul className="space-y-2 text-white/80 mt-4">
                  <li className="flex items-start space-x-2">
                    <span className="text-white">•</span>
                    <span>Make a meaningful difference in children's lives</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-white">•</span>
                    <span>Work with a dedicated, multidisciplinary team</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-white">•</span>
                    <span>Opportunities for professional development</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-white">•</span>
                    <span>Flexible work arrangements</span>
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row mt-4">
                <Link href="/careers">
                  <Button className="bg-white text-amber-600 hover:bg-gray-100 font-bold">View Open Positions</Button>
                </Link>
                <Link href="/volunteer">
                  <Button variant="outline" className="text-white border-white hover:bg-white/20">
                    Volunteer Opportunities
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-white/20 blur-sm"></div>
              <img
                src="/placeholder.svg?height=550&width=750"
                alt="Our team working together"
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

// Helper function to get readable category labels
function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    doctors: "Doctor",
    nurses: "Nurse",
    supportive: "Supportive Care",
    administrative: "Administrative",
  }
  return labels[category] || category
}

// Sample data for team members
const teamMembers = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    role: "Pediatric Oncologist",
    category: "doctors",
    specialties: ["Leukemia", "Lymphoma"],
    bio: "Dr. Johnson has over 15 years of experience in pediatric oncology. She specializes in treating leukemia and lymphoma in children and is passionate about improving treatment outcomes while minimizing side effects.",
    image: "/placeholder.svg?height=150&width=150",
    email: "sarah.johnson@hopeandhealing.org",
    phone: "+1 (555) 123-4567",
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    role: "Pediatric Neurologist",
    category: "doctors",
    specialties: ["Brain Tumors", "Neuroblastoma"],
    bio: "Dr. Chen focuses on pediatric brain tumors and neurological complications of cancer treatment. He works closely with our multidisciplinary team to provide comprehensive care for children with CNS tumors.",
    image: "/placeholder.svg?height=150&width=150",
    email: "michael.chen@hopeandhealing.org",
    phone: "+1 (555) 123-4568",
  },
  {
    id: 3,
    name: "Dr. Aisha Patel",
    role: "Pediatric Palliative Care Specialist",
    category: "doctors",
    specialties: ["Pain Management", "Symptom Control"],
    bio: "Dr. Patel leads our palliative care program, focusing on improving quality of life for children with cancer through expert pain management and symptom control. She is dedicated to supporting both patients and their families.",
    image: "/placeholder.svg?height=150&width=150",
    email: "aisha.patel@hopeandhealing.org",
    phone: "+1 (555) 123-4569",
  },
  {
    id: 4,
    name: "Maria Rodriguez",
    role: "Pediatric Oncology Nurse",
    category: "nurses",
    specialties: ["Chemotherapy Administration", "Patient Education"],
    bio: "Maria has been a pediatric oncology nurse for 10 years. She excels at administering treatments while making children feel comfortable and safe. She's known for her gentle approach and ability to explain complex treatments in simple terms.",
    image: "/placeholder.svg?height=150&width=150",
    email: "maria.rodriguez@hopeandhealing.org",
    phone: "+1 (555) 123-4570",
  },
  {
    id: 5,
    name: "James Wilson",
    role: "Nurse Practitioner",
    category: "nurses",
    specialties: ["Supportive Care", "Survivorship"],
    bio: "James works with our patients throughout their cancer journey and into survivorship. He coordinates care between specialists and helps families navigate the healthcare system, ensuring continuity of care.",
    image: "/placeholder.svg?height=150&width=150",
    email: "james.wilson@hopeandhealing.org",
    phone: "+1 (555) 123-4571",
  },
  {
    id: 6,
    name: "Emily Nguyen",
    role: "Child Life Specialist",
    category: "supportive",
    specialties: ["Therapeutic Play", "Procedural Support"],
    bio: "Emily helps children cope with the challenges of hospitalization and illness through play, preparation, and self-expression activities. She works to minimize stress and anxiety while promoting normal development.",
    image: "/placeholder.svg?height=150&width=150",
    email: "emily.nguyen@hopeandhealing.org",
    phone: "+1 (555) 123-4572",
  },
  {
    id: 7,
    name: "David Okafor",
    role: "Social Worker",
    category: "supportive",
    specialties: ["Family Support", "Resource Navigation"],
    bio: "David provides emotional support to families and helps them access community resources. He assists with practical matters like insurance, financial concerns, and connecting families with support groups.",
    image: "/placeholder.svg?height=150&width=150",
    email: "david.okafor@hopeandhealing.org",
    phone: "+1 (555) 123-4573",
  },
  {
    id: 8,
    name: "Lisa Kim",
    role: "Art Therapist",
    category: "supportive",
    specialties: ["Expressive Arts", "Emotional Processing"],
    bio: "Lisa uses art to help children express feelings that may be difficult to put into words. Her sessions provide opportunities for self-expression, building coping skills, and processing the emotional impact of cancer.",
    image: "/placeholder.svg?height=150&width=150",
    email: "lisa.kim@hopeandhealing.org",
    phone: "+1 (555) 123-4574",
  },
  {
    id: 9,
    name: "Robert Martinez",
    role: "Nutritionist",
    category: "supportive",
    specialties: ["Pediatric Nutrition", "Managing Treatment Side Effects"],
    bio: "Robert develops individualized nutrition plans to support children through cancer treatment. He specializes in strategies to maintain adequate nutrition despite treatment side effects like nausea and taste changes.",
    image: "/placeholder.svg?height=150&width=150",
    email: "robert.martinez@hopeandhealing.org",
    phone: "+1 (555) 123-4575",
  },
  {
    id: 10,
    name: "Jennifer Taylor",
    role: "Program Director",
    category: "administrative",
    specialties: ["Program Development", "Quality Improvement"],
    bio: "Jennifer oversees our programs and ensures they meet the highest standards of care. She works closely with all team members to coordinate services and continuously improve our approach to supporting children with cancer.",
    image: "/placeholder.svg?height=150&width=150",
    email: "jennifer.taylor@hopeandhealing.org",
    phone: "+1 (555) 123-4576",
  },
  {
    id: 11,
    name: "Thomas Wright",
    role: "Volunteer Coordinator",
    category: "administrative",
    specialties: ["Volunteer Management", "Community Outreach"],
    bio: "Thomas recruits, trains, and coordinates our dedicated volunteers. He matches volunteers' skills and interests with program needs to enhance our services while providing meaningful experiences for volunteers.",
    image: "/placeholder.svg?height=150&width=150",
    email: "thomas.wright@hopeandhealing.org",
    phone: "+1 (555) 123-4577",
  },
  {
    id: 12,
    name: "Dr. Elena Gomez",
    role: "Research Director",
    category: "doctors",
    specialties: ["Clinical Trials", "Translational Research"],
    bio: "Dr. Gomez leads our research initiatives, working to bring promising new treatments from the lab to our patients. She coordinates clinical trials and collaborates with research institutions to advance pediatric cancer care.",
    image: "/placeholder.svg?height=150&width=150",
    email: "elena.gomez@hopeandhealing.org",
    phone: "+1 (555) 123-4578",
  },
]
