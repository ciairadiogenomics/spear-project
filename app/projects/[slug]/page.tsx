"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Globe, MapPin, Users, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  // Find the project by slug
  const project = projects.find((p) => p.slug === params.slug) || projects[0]
  const [selectedImage, setSelectedImage] = useState<string | null>(null)

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-waves">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <Link href="/projects" className="flex items-center text-sm text-white/80 hover:text-white">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Link>
              <div className="space-y-2">
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-400/20 text-white border-amber-400/30">
                  {project.category}
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">{project.title}</h1>
                <p className="max-w-[600px] text-white/80 md:text-xl">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-4 mt-4">
                <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                  <MapPin className="h-4 w-4 text-amber-200" />
                  <span>{project.location}</span>
                </div>
                <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                  <Calendar className="h-4 w-4 text-amber-200" />
                  <span>Started: January 2023</span>
                </div>
                <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                  <Users className="h-4 w-4 text-amber-200" />
                  <span>Impact: {project.impact}</span>
                </div>
                <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                  <Globe className="h-4 w-4 text-amber-200" />
                  <span>Status: {project.status}</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 blur-sm"></div>
              <img
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last shadow-lg"
                width={550}
                height={310}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="absolute inset-0 bg-pattern-dots opacity-10"></div>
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
                  <TabsTrigger
                    value="updates"
                    className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
                  >
                    Updates
                  </TabsTrigger>
                  <TabsTrigger
                    value="gallery"
                    className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
                  >
                    Gallery
                  </TabsTrigger>
                  <TabsTrigger
                    value="team"
                    className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
                  >
                    Team
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="overview" className="pt-6">
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold gradient-text">Project Overview</h2>
                    <p className="text-gray-500 dark:text-gray-400">
                      {project.longDescription ||
                        `This is an extended description of the ${project.title} project. Here we would include detailed information about the project's goals, methodology, and expected outcomes. The text would explain the community needs being addressed and how this project aligns with our organization's mission and values.`}
                    </p>
                    <h3 className="text-xl font-bold mt-6 text-amber-700">Objectives</h3>
                    <ul className="list-disc pl-6 space-y-2 text-gray-500 dark:text-gray-400">
                      <li>Improve access to essential resources for underserved communities</li>
                      <li>Build sustainable infrastructure that can be maintained locally</li>
                      <li>Provide education and training to community members</li>
                      <li>Create long-term positive impact through community engagement</li>
                      <li>Establish partnerships with local organizations for ongoing support</li>
                    </ul>
                    <h3 className="text-xl font-bold mt-6 text-amber-700">Methodology</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Our approach involves close collaboration with local communities to ensure that solutions are
                      culturally appropriate and address the specific needs identified by community members. We employ a
                      participatory design process and focus on building local capacity to maintain and expand upon
                      project outcomes.
                    </p>
                    <h3 className="text-xl font-bold mt-6 text-amber-700">Expected Outcomes</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Through this project, we aim to achieve measurable improvements in community well-being, including
                      increased access to essential services, enhanced economic opportunities, and strengthened
                      community resilience. Specific metrics for success include [specific metrics relevant to the
                      project].
                    </p>
                  </div>
                </TabsContent>
                <TabsContent value="updates" className="pt-6">
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold gradient-text">Project Updates</h2>
                    <div className="space-y-8">
                      {[1, 2, 3].map((update) => (
                        <div key={update} className="border-b pb-6 last:border-0">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="text-xl font-bold text-amber-700">Quarterly Progress Report #{update}</h3>
                            <span className="text-sm text-gray-500 bg-amber-50 px-3 py-1 rounded-full">
                              {new Date(2023, 6 + update * 3, 15).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-gray-500 dark:text-gray-400 mb-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut
                            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
                            laboris nisi ut aliquip ex ea commodo consequat.
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                            <div className="relative group">
                              <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-400 opacity-0 group-hover:opacity-100 blur-sm transition-opacity"></div>
                              <img
                                src="/placeholder.svg?height=150&width=200"
                                alt="Update photo"
                                className="relative rounded-lg object-cover w-full h-32 z-10"
                              />
                            </div>
                            <div className="relative group">
                              <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-amber-500 to-yellow-400 opacity-0 group-hover:opacity-100 blur-sm transition-opacity"></div>
                              <img
                                src="/placeholder.svg?height=150&width=200"
                                alt="Update photo"
                                className="relative rounded-lg object-cover w-full h-32 z-10"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="gallery" className="pt-6">
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold gradient-text">Project Gallery</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {[1, 2, 3, 4, 5, 6].map((img) => (
                        <div
                          key={img}
                          className="relative group overflow-hidden rounded-lg cursor-pointer"
                          onClick={() =>
                            setSelectedImage(`/placeholder.svg?height=600&width=800&text=Project+Image+${img}`)
                          }
                        >
                          <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-yellow-400 opacity-0 group-hover:opacity-100 blur-sm transition-opacity"></div>
                          <img
                            src={`/placeholder.svg?height=200&width=300&text=Project+Image+${img}`}
                            alt={`Project image ${img}`}
                            className="relative rounded-lg object-cover w-full h-48 transform transition-transform group-hover:scale-105 z-10"
                          />
                          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20">
                            <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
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
                                className="text-white h-6 w-6"
                              >
                                <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path>
                              </svg>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lightbox for full-size image view */}
                  {selectedImage && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 animate-in fade-in-90">
                      <div className="relative max-w-4xl max-h-[90vh] w-full">
                        <button
                          className="absolute -top-12 right-0 bg-white/20 p-2 rounded-full text-white hover:bg-white/40 transition-colors"
                          onClick={() => setSelectedImage(null)}
                        >
                          <X className="h-6 w-6" />
                        </button>
                        <img
                          src={selectedImage || "/placeholder.svg"}
                          alt="Project image full view"
                          className="w-full h-auto max-h-[90vh] object-contain rounded-lg"
                        />
                      </div>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="team" className="pt-6">
                  <div className="space-y-6">
                    <h2 className="text-2xl font-bold gradient-text">Project Team</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                      {[
                        {
                          name: "Sarah Johnson",
                          role: "Project Manager",
                          image: "/placeholder.svg?height=100&width=100",
                        },
                        {
                          name: "Michael Chen",
                          role: "Field Coordinator",
                          image: "/placeholder.svg?height=100&width=100",
                        },
                        {
                          name: "Aisha Patel",
                          role: "Community Liaison",
                          image: "/placeholder.svg?height=100&width=100",
                        },
                        {
                          name: "Carlos Rodriguez",
                          role: "Technical Specialist",
                          image: "/placeholder.svg?height=100&width=100",
                        },
                        {
                          name: "Emma Wilson",
                          role: "Monitoring & Evaluation",
                          image: "/placeholder.svg?height=100&width=100",
                        },
                        { name: "David Okafor", role: "Local Partner", image: "/placeholder.svg?height=100&width=100" },
                      ].map((member, index) => (
                        <div
                          key={index}
                          className="flex flex-col items-center text-center p-6 border rounded-2xl bg-gradient-to-br from-white to-amber-50 hover:shadow-md transition-shadow"
                        >
                          <div className="relative mb-4">
                            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 blur-sm"></div>
                            <img
                              src={member.image || "/placeholder.svg"}
                              alt={member.name}
                              className="relative rounded-full w-24 h-24 object-cover z-10"
                            />
                          </div>
                          <h3 className="font-bold text-amber-700">{member.name}</h3>
                          <p className="text-sm text-gray-500">{member.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
            <div className="space-y-6">
              <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                <h3 className="text-xl font-bold mb-4 gradient-text">Project Funding</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm font-medium">75%</span>
                    </div>
                    <Progress
                      value={75}
                      className="h-3 bg-gray-200 rounded-full"
                      indicatorClassName="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 rounded-full"
                    />
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Raised: $75,000</span>
                    <span>Goal: $100,000</span>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white border-none">
                    Support This Project
                  </Button>
                </div>
              </div>
              <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                <h3 className="text-xl font-bold mb-4 gradient-text">Get Involved</h3>
                <div className="space-y-4">
                  <p className="text-sm text-gray-500">
                    There are many ways you can contribute to this project beyond financial support.
                  </p>
                  <div className="space-y-2">
                    <Button variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-50">
                      Volunteer
                    </Button>
                    <Button variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-50">
                      Partner With Us
                    </Button>
                    <Button variant="outline" className="w-full border-amber-300 text-amber-700 hover:bg-amber-50">
                      Share This Project
                    </Button>
                  </div>
                </div>
              </div>
              <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                <h3 className="text-xl font-bold mb-4 gradient-text">Related Projects</h3>
                <div className="space-y-4">
                  {projects
                    .slice(0, 3)
                    .filter((p) => p.id !== project.id)
                    .map((relatedProject) => (
                      <Link
                        href={`/projects/${relatedProject.slug}`}
                        key={relatedProject.id}
                        className="flex gap-3 hover:bg-amber-50 p-2 rounded-lg transition-colors"
                      >
                        <div className="relative w-16 h-16 flex-shrink-0">
                          <div className="absolute -inset-0.5 rounded-md bg-gradient-to-r from-amber-500 to-yellow-400 opacity-0 group-hover:opacity-100 blur-[2px]"></div>
                          <img
                            src={relatedProject.image || "/placeholder.svg"}
                            alt={relatedProject.title}
                            className="relative w-16 h-16 object-cover rounded-md z-10"
                          />
                        </div>
                        <div>
                          <h4 className="font-medium text-sm text-amber-700">{relatedProject.title}</h4>
                          <p className="text-xs text-gray-500">{relatedProject.location}</p>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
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
]
