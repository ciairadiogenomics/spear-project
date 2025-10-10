"use client"
import Link from "next/link"
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  Calendar,
  GraduationCap,
  Award,
  FileText,
  Clock,
  ArrowRight,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TeamMemberPage({ params }: { params: { id: string } }) {
  const memberId = Number.parseInt(params.id)
  const member = teamMembers.find((m) => m.id === memberId)

  if (!member) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <h1 className="text-2xl font-bold text-amber-700 mb-4">Team Member Not Found</h1>
        <p className="text-gray-500 mb-6">The team member you're looking for doesn't exist or has been removed.</p>
        <Link href="/team">
          <Button className="bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Team
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-dots">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <Link href="/team" className="flex items-center text-sm text-white/80 hover:text-white mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Team
          </Link>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-400/20 text-white border-amber-400/30">
                  {getCategoryLabel(member.category)}
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">{member.name}</h1>
                <p className="text-2xl text-white/90">{member.role}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {member.specialties &&
                    member.specialties.map((specialty, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-medium text-white"
                      >
                        {specialty}
                      </span>
                    ))}
                </div>
              </div>
              <p className="text-white/80 md:text-lg">{member.bio}</p>
              <div className="flex flex-wrap gap-4 mt-4">
                {member.email && (
                  <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                    <Mail className="h-4 w-4 text-amber-200" />
                    <span>{member.email}</span>
                  </div>
                )}
                {member.phone && (
                  <div className="flex items-center gap-1 text-sm bg-white/10 px-3 py-1 rounded-full">
                    <Phone className="h-4 w-4 text-amber-200" />
                    <span>{member.phone}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 blur-sm"></div>
              <img
                src={member.image || "/placeholder.svg?height=400&width=400"}
                alt={member.name}
                className="relative mx-auto aspect-square overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last shadow-lg"
                width={400}
                height={400}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Profile Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="absolute inset-0 bg-pattern-bubbles opacity-10"></div>
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 mb-8">
              <TabsTrigger
                value="about"
                className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
              >
                About
              </TabsTrigger>
              <TabsTrigger
                value="expertise"
                className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
              >
                Expertise
              </TabsTrigger>
              <TabsTrigger
                value="education"
                className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
              >
                Education
              </TabsTrigger>
              <TabsTrigger
                value="schedule"
                className="rounded-none data-[state=active]:border-b-2 data-[state=active]:border-amber-500 data-[state=active]:text-amber-700 data-[state=active]:shadow-none"
              >
                Schedule
              </TabsTrigger>
            </TabsList>

            <TabsContent value="about" className="space-y-6">
              <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
                <div className="lg:col-span-2 space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold gradient-text mb-4">About {member.name}</h2>
                    <p className="text-gray-700">
                      {member.fullBio ||
                        `${member.bio} Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.`}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-amber-700 mb-3">Approach to Care</h3>
                    <p className="text-gray-700 mb-4">
                      {member.approachToCare ||
                        "I believe in treating the whole child, not just the disease. My approach focuses on personalized care that considers each child's unique needs, family circumstances, and quality of life. I work closely with our multidisciplinary team to ensure comprehensive support throughout the cancer journey."}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-amber-700 mb-3">Professional Philosophy</h3>
                    <p className="text-gray-700">
                      {member.philosophy ||
                        "Every child deserves compassionate, evidence-based care delivered with respect and dignity. I'm committed to open communication with families, involving them as partners in the care process, and ensuring they have the information and support they need to make informed decisions."}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                    <h3 className="text-xl font-bold mb-4 gradient-text">Contact Information</h3>
                    <div className="space-y-3">
                      {member.email && (
                        <div className="flex items-start space-x-3">
                          <Mail className="h-5 w-5 text-amber-500 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-amber-700">Email</h4>
                            <p className="text-gray-700">{member.email}</p>
                          </div>
                        </div>
                      )}

                      {member.phone && (
                        <div className="flex items-start space-x-3">
                          <Phone className="h-5 w-5 text-amber-500 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-amber-700">Phone</h4>
                            <p className="text-gray-700">{member.phone}</p>
                          </div>
                        </div>
                      )}

                      {member.office && (
                        <div className="flex items-start space-x-3">
                          <MapPin className="h-5 w-5 text-amber-500 mt-0.5" />
                          <div>
                            <h4 className="font-medium text-amber-700">Office</h4>
                            <p className="text-gray-700">{member.office}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                    <h3 className="text-xl font-bold mb-4 gradient-text">Languages</h3>
                    <ul className="space-y-1 text-gray-700">
                      {member.languages ? (
                        member.languages.map((language, index) => (
                          <li key={index} className="flex items-center">
                            <span className="text-amber-500 mr-2">•</span> {language}
                          </li>
                        ))
                      ) : (
                        <>
                          <li className="flex items-center">
                            <span className="text-amber-500 mr-2">•</span> English
                          </li>
                          <li className="flex items-center">
                            <span className="text-amber-500 mr-2">•</span> Spanish
                          </li>
                        </>
                      )}
                    </ul>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white border-none">
                    Request an Appointment
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="expertise" className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text mb-4">Areas of Expertise</h2>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                  <h3 className="text-xl font-bold text-amber-700 mb-3">Clinical Focus</h3>
                  <ul className="space-y-2 text-gray-700">
                    {member.specialties ? (
                      member.specialties.map((specialty, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-amber-500 mr-2">•</span> {specialty}
                        </li>
                      ))
                    ) : (
                      <>
                        <li className="flex items-start">
                          <span className="text-amber-500 mr-2">•</span> Pediatric Cancer Care
                        </li>
                        <li className="flex items-start">
                          <span className="text-amber-500 mr-2">•</span> Supportive Care
                        </li>
                      </>
                    )}
                  </ul>
                </div>

                <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                  <h3 className="text-xl font-bold text-amber-700 mb-3">Research Interests</h3>
                  <ul className="space-y-2 text-gray-700">
                    {member.researchInterests ? (
                      member.researchInterests.map((interest, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-amber-500 mr-2">•</span> {interest}
                        </li>
                      ))
                    ) : (
                      <>
                        <li className="flex items-start">
                          <span className="text-amber-500 mr-2">•</span> Improving quality of life during treatment
                        </li>
                        <li className="flex items-start">
                          <span className="text-amber-500 mr-2">•</span> Reducing treatment side effects
                        </li>
                        <li className="flex items-start">
                          <span className="text-amber-500 mr-2">•</span> Innovative care delivery models
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </div>

              <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm mt-6">
                <h3 className="text-xl font-bold text-amber-700 mb-3">Publications & Presentations</h3>
                <div className="space-y-4">
                  {member.publications ? (
                    member.publications.map((publication, index) => (
                      <div key={index} className="border-b border-amber-100 last:border-0 pb-4 last:pb-0">
                        <h4 className="font-medium text-amber-900">{publication.title}</h4>
                        <p className="text-sm text-gray-500">
                          {publication.journal}, {publication.year}
                        </p>
                      </div>
                    ))
                  ) : (
                    <>
                      <div className="border-b border-amber-100 pb-4">
                        <h4 className="font-medium text-amber-900">
                          Improving Palliative Care Access for Children with Cancer
                        </h4>
                        <p className="text-sm text-gray-500">Journal of Pediatric Oncology, 2022</p>
                      </div>
                      <div className="border-b border-amber-100 pb-4">
                        <h4 className="font-medium text-amber-900">
                          Family-Centered Care Approaches in Pediatric Oncology
                        </h4>
                        <p className="text-sm text-gray-500">Pediatric Care Quarterly, 2021</p>
                      </div>
                      <div>
                        <h4 className="font-medium text-amber-900">
                          Integrating Supportive Care in Pediatric Cancer Treatment
                        </h4>
                        <p className="text-sm text-gray-500">International Conference on Pediatric Oncology, 2020</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="education" className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text mb-4">Education & Training</h2>

              <div className="space-y-6">
                <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                  <h3 className="text-xl font-bold text-amber-700 mb-3">
                    <GraduationCap className="h-6 w-6 inline-block mr-2 text-amber-500" />
                    Education
                  </h3>
                  <div className="space-y-4">
                    {member.education ? (
                      member.education.map((edu, index) => (
                        <div key={index} className="border-b border-amber-100 last:border-0 pb-4 last:pb-0">
                          <h4 className="font-medium text-amber-900">{edu.degree}</h4>
                          <p className="text-gray-700">{edu.institution}</p>
                          <p className="text-sm text-gray-500">{edu.year}</p>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="border-b border-amber-100 pb-4">
                          <h4 className="font-medium text-amber-900">MD, Medicine</h4>
                          <p className="text-gray-700">Johns Hopkins University School of Medicine</p>
                          <p className="text-sm text-gray-500">2010</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-amber-900">BS, Biology</h4>
                          <p className="text-gray-700">University of California, Berkeley</p>
                          <p className="text-sm text-gray-500">2006</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                  <h3 className="text-xl font-bold text-amber-700 mb-3">
                    <FileText className="h-6 w-6 inline-block mr-2 text-amber-500" />
                    Training & Certification
                  </h3>
                  <div className="space-y-4">
                    {member.certifications ? (
                      member.certifications.map((cert, index) => (
                        <div key={index} className="border-b border-amber-100 last:border-0 pb-4 last:pb-0">
                          <h4 className="font-medium text-amber-900">{cert.name}</h4>
                          <p className="text-gray-700">{cert.organization}</p>
                          <p className="text-sm text-gray-500">{cert.year}</p>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="border-b border-amber-100 pb-4">
                          <h4 className="font-medium text-amber-900">Board Certification, Pediatric Oncology</h4>
                          <p className="text-gray-700">American Board of Pediatrics</p>
                          <p className="text-sm text-gray-500">2015</p>
                        </div>
                        <div className="border-b border-amber-100 pb-4">
                          <h4 className="font-medium text-amber-900">Fellowship, Pediatric Oncology</h4>
                          <p className="text-gray-700">Memorial Sloan Kettering Cancer Center</p>
                          <p className="text-sm text-gray-500">2012-2015</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-amber-900">Residency, Pediatrics</h4>
                          <p className="text-gray-700">Children's Hospital of Philadelphia</p>
                          <p className="text-sm text-gray-500">2010-2012</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                  <h3 className="text-xl font-bold text-amber-700 mb-3">
                    <Award className="h-6 w-6 inline-block mr-2 text-amber-500" />
                    Awards & Honors
                  </h3>
                  <div className="space-y-4">
                    {member.awards ? (
                      member.awards.map((award, index) => (
                        <div key={index} className="border-b border-amber-100 last:border-0 pb-4 last:pb-0">
                          <h4 className="font-medium text-amber-900">{award.name}</h4>
                          <p className="text-sm text-gray-500">{award.year}</p>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="border-b border-amber-100 pb-4">
                          <h4 className="font-medium text-amber-900">Excellence in Patient Care Award</h4>
                          <p className="text-sm text-gray-500">2021</p>
                        </div>
                        <div className="border-b border-amber-100 pb-4">
                          <h4 className="font-medium text-amber-900">Young Investigator Award</h4>
                          <p className="text-sm text-gray-500">2018</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-amber-900">Compassionate Care Recognition</h4>
                          <p className="text-sm text-gray-500">2016</p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="schedule" className="space-y-6">
              <h2 className="text-2xl font-bold gradient-text mb-4">Schedule & Availability</h2>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                  <h3 className="text-xl font-bold text-amber-700 mb-3">
                    <Clock className="h-6 w-6 inline-block mr-2 text-amber-500" />
                    Office Hours
                  </h3>
                  <div className="space-y-2">
                    {member.officeHours ? (
                      Object.entries(member.officeHours).map(([day, hours], index) => (
                        <div key={index} className="flex justify-between">
                          <span className="font-medium text-gray-700">{day}</span>
                          <span className="text-gray-700">{hours}</span>
                        </div>
                      ))
                    ) : (
                      <>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Monday</span>
                          <span className="text-gray-700">9:00 AM - 5:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Tuesday</span>
                          <span className="text-gray-700">9:00 AM - 5:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Wednesday</span>
                          <span className="text-gray-700">9:00 AM - 5:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Thursday</span>
                          <span className="text-gray-700">9:00 AM - 5:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Friday</span>
                          <span className="text-gray-700">9:00 AM - 3:00 PM</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Saturday</span>
                          <span className="text-gray-700">Closed</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="font-medium text-gray-700">Sunday</span>
                          <span className="text-gray-700">Closed</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm">
                  <h3 className="text-xl font-bold text-amber-700 mb-3">
                    <Calendar className="h-6 w-6 inline-block mr-2 text-amber-500" />
                    Appointment Information
                  </h3>
                  <div className="space-y-4 text-gray-700">
                    <p>To schedule an appointment with {member.name}, please contact our scheduling team:</p>
                    <div className="bg-amber-50 p-4 rounded-lg">
                      <p className="font-medium">Phone: (555) 123-4567</p>
                      <p className="font-medium">Email: appointments@hopeandhealing.org</p>
                    </div>
                    <p className="text-sm">
                      Please note that a referral may be required for new patients. Our team will guide you through the
                      process and help you prepare for your visit.
                    </p>
                  </div>
                  <div className="mt-6">
                    <Button className="w-full bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-white border-none">
                      Request an Appointment
                    </Button>
                  </div>
                </div>
              </div>

              <div className="border rounded-2xl p-6 bg-gradient-to-br from-white to-amber-50 shadow-sm mt-6">
                <h3 className="text-xl font-bold text-amber-700 mb-3">Locations</h3>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-medium text-amber-900">Main Hospital</h4>
                    <p className="text-gray-700">123 Hope Street, New York, NY 10001</p>
                    <p className="text-sm text-gray-500 mt-2">Floor 3, Pediatric Oncology Wing</p>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <h4 className="font-medium text-amber-900">Outpatient Clinic</h4>
                    <p className="text-gray-700">456 Healing Avenue, New York, NY 10002</p>
                    <p className="text-sm text-gray-500 mt-2">Suite 200</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Related Team Members */}
      <section className="w-full py-12 md:py-24 bg-white">
        <div className="container px-4 md:px-6">
          <h2 className="text-2xl font-bold gradient-text mb-8">Meet Related Team Members</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers
              .filter((m) => m.id !== member.id && m.category === member.category)
              .slice(0, 3)
              .map((relatedMember) => (
                <Link href={`/team/${relatedMember.id}`} key={relatedMember.id} className="group">
                  <div className="flex flex-col h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-lg transform transition-transform hover:-translate-y-1">
                    <div className="p-6 flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <img
                          src={relatedMember.image || "/placeholder.svg?height=100&width=100"}
                          alt={relatedMember.name}
                          className="relative rounded-full w-24 h-24 object-cover z-10"
                        />
                      </div>
                      <h3 className="text-lg font-bold text-amber-900">{relatedMember.name}</h3>
                      <p className="text-amber-600 font-medium">{relatedMember.role}</p>
                      <div className="mt-2">
                        <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border-amber-200">
                          {getCategoryLabel(relatedMember.category)}
                        </span>
                      </div>
                    </div>
                    <div className="p-4 border-t bg-gradient-to-r from-amber-50 to-yellow-50 mt-auto">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full gap-1 text-amber-700 hover:text-amber-900 hover:bg-amber-100 group-hover:bg-amber-100 transition-colors"
                      >
                        View Profile
                        <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                </Link>
              ))}
          </div>

          <div className="flex justify-center mt-8">
            <Link href="/team">
              <Button variant="outline" className="border-amber-300 text-amber-700 hover:bg-amber-50">
                View All Team Members
              </Button>
            </Link>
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
    office: "Main Hospital, Floor 3, Room 302",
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
