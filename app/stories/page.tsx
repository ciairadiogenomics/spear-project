import Link from "next/link"
import { ArrowLeft, Calendar, Quote } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function StoriesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-gray-100 to-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern-dots opacity-5"></div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl text-gray-900">Stories of Hope</h1>
              <p className="max-w-[700px] text-gray-600 md:text-xl/relaxed">
                Read inspiring stories from the children and families we support through their cancer journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Story */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-gray-300 to-gray-400 blur-sm"></div>
              <img
                src="/placeholder.svg?height=550&width=750"
                alt="A child smiling during recovery"
                className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full shadow-lg"
                width={550}
                height={310}
              />
            </div>
            <div className="flex flex-col justify-center space-y-4">
              <div className="inline-flex items-center space-x-1 text-sm text-gray-500">
                <Calendar className="h-4 w-4" />
                <span>April 12, 2023</span>
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter text-gray-900">
                  Michael's Story: Finding Joy in the Journey
                </h2>
                <p className="text-gray-500 md:text-lg">
                  When 6-year-old Michael was diagnosed with neuroblastoma, his family's world was turned upside down.
                  Through the support of our palliative care team and the courage of this remarkable boy, they found
                  moments of joy even in the most challenging times.
                </p>
                <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600">
                  "Even on the hardest days, Michael found something to smile about. His resilience taught us all what
                  true strength looks like." — Sarah, Michael's mother
                </blockquote>
              </div>
              <div>
                <Link href="/stories/michaels-story">
                  <Button variant="outline" className="group border-gray-500 text-gray-700 hover:bg-gray-50">
                    Read Michael's Full Story
                    <ArrowLeft className="ml-2 h-4 w-4 rotate-180" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-100">
        <div className="absolute inset-0 bg-pattern-waves opacity-5"></div>
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center mb-10">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-gray-900">More Stories</h2>
              <p className="max-w-[700px] text-gray-600">
                Each story represents a unique journey of courage, hope, and resilience.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((story) => (
              <Link href={`/stories/${story.slug}`} key={story.id} className="group">
                <div className="flex flex-col h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-lg transform transition-transform hover:-translate-y-1">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={story.image || "/placeholder.svg"}
                      alt={story.title}
                      className="object-cover w-full h-full transition-transform group-hover:scale-105"
                      width={400}
                      height={225}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="flex flex-col space-y-2 p-4 flex-1">
                    <div className="inline-flex items-center space-x-1 text-sm text-gray-500">
                      <Calendar className="h-4 w-4" />
                      <span>{story.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{story.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 line-clamp-3">{story.excerpt}</p>

                    {story.quote && (
                      <div className="mt-2 pt-2 border-t border-gray-100">
                        <div className="flex items-start space-x-2">
                          <Quote className="h-4 w-4 text-gray-400 mt-1 flex-shrink-0" />
                          <p className="text-sm italic text-gray-600">{story.quote}</p>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center pt-2 mt-auto">
                      <span className="text-sm text-gray-500">{story.author}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Share Your Story */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-gray-800 to-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern-zigzag opacity-5"></div>
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Share Your Story</h2>
                <p className="text-white/80 md:text-lg">
                  Your experience can inspire others and help families facing similar challenges. We'd be honored to
                  share your journey as part of our community of hope.
                </p>
                <ul className="space-y-2 text-white/80">
                  <li className="flex items-start space-x-2">
                    <span className="text-white">•</span>
                    <span>Stories from children with cancer</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-white">•</span>
                    <span>Parent and caregiver perspectives</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-white">•</span>
                    <span>Healthcare professional experiences</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-white">•</span>
                    <span>Volunteer and supporter stories</span>
                  </li>
                </ul>
              </div>
              <div>
                <Link href="/contact?type=story">
                  <Button className="bg-white text-gray-900 hover:bg-gray-100">Submit Your Story</Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative">
                    <div className="absolute -inset-1 rounded-xl bg-white/20 blur-sm"></div>
                    <img
                      src="/placeholder.svg?height=200&width=300"
                      alt="Child with family"
                      className="relative rounded-xl object-cover h-40 w-full"
                    />
                  </div>
                  <div className="relative mt-8">
                    <div className="absolute -inset-1 rounded-xl bg-white/20 blur-sm"></div>
                    <img
                      src="/placeholder.svg?height=200&width=300"
                      alt="Healthcare professional with patient"
                      className="relative rounded-xl object-cover h-40 w-full"
                    />
                  </div>
                </div>
                <div className="space-y-4 mt-6">
                  <div className="relative">
                    <div className="absolute -inset-1 rounded-xl bg-white/20 blur-sm"></div>
                    <img
                      src="/placeholder.svg?height=200&width=300"
                      alt="Child in treatment"
                      className="relative rounded-xl object-cover h-40 w-full"
                    />
                  </div>
                  <div className="relative mt-8">
                    <div className="absolute -inset-1 rounded-xl bg-white/20 blur-sm"></div>
                    <img
                      src="/placeholder.svg?height=200&width=300"
                      alt="Support group"
                      className="relative rounded-xl object-cover h-40 w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Sample data for stories
const stories = [
  {
    id: 1,
    slug: "emmas-journey",
    title: "Emma's Journey of Courage",
    excerpt: "How 8-year-old Emma found strength and joy during her treatment for leukemia.",
    image: "/placeholder.svg?height=225&width=400",
    date: "March 15, 2023",
    author: "Written by Emma's father",
    quote: "Emma taught us that bravery isn't about not being scared, it's about facing your fears with a smile.",
  },
  {
    id: 2,
    slug: "the-rodriguez-family",
    title: "The Rodriguez Family's Story",
    excerpt: "A family's perspective on navigating the challenges of childhood cancer together.",
    image: "/placeholder.svg?height=225&width=400",
    date: "February 3, 2023",
    author: "The Rodriguez Family",
    quote: "We learned to take each day as it comes and celebrate every small victory along the way.",
  },
  {
    id: 3,
    slug: "dr-patel-perspective",
    title: "A Doctor's Perspective: Dr. Patel",
    excerpt: "How specialized training transformed one doctor's approach to pediatric cancer care.",
    image: "/placeholder.svg?height=225&width=400",
    date: "January 20, 2023",
    author: "Dr. Anita Patel, Oncologist",
  },
  {
    id: 4,
    slug: "supporting-siblings",
    title: "Supporting Siblings: The Unseen Heroes",
    excerpt: "How the brothers and sisters of children with cancer navigate their own unique challenges.",
    image: "/placeholder.svg?height=225&width=400",
    date: "December 12, 2022",
    author: "Child Life Specialist Team",
    quote: "Siblings often become the strongest advocates and most compassionate supporters.",
  },
  {
    id: 5,
    slug: "jasons-art-therapy",
    title: "Jason's Healing Through Art",
    excerpt: "How art therapy helped 10-year-old Jason express his feelings during cancer treatment.",
    image: "/placeholder.svg?height=225&width=400",
    date: "November 5, 2022",
    author: "Maria Chen, Art Therapist",
    quote: "When Jason couldn't find the words, his artwork spoke volumes about his journey.",
  },
  {
    id: 6,
    slug: "nurse-sarah-story",
    title: "A Day in the Life: Nurse Sarah",
    excerpt: "An inside look at the dedicated professionals who provide daily care to children with cancer.",
    image: "/placeholder.svg?height=225&width=400",
    date: "October 18, 2022",
    author: "Sarah Johnson, Pediatric Oncology Nurse",
  },
]
