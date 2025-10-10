import Link from "next/link";
import {
  ArrowRight,
  Heart,
  BookOpen,
  Users,
  Download,
  Microscope,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-400 to-yellow-300 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-dots">
          <div className="absolute top-1/4 -right-24 w-64 h-64 bg-yellow-300 rounded-full opacity-30 blur-3xl animate-pulse-glow"></div>
          <div
            className="absolute bottom-1/4 -left-24 w-64 h-64 bg-amber-400 rounded-full opacity-30 blur-3xl animate-pulse-glow"
            style={{ animationDelay: "1.5s" }}
          ></div>

          {/* Childish design elements */}
          <div className="absolute top-20 right-20 w-16 h-16 bg-yellow-300 rounded-star opacity-20 animate-float"></div>
          <div
            className="absolute bottom-20 left-1/4 w-12 h-12 bg-amber-300 rounded-full opacity-20 animate-float"
            style={{ animationDelay: "1s" }}
          ></div>
          <div
            className="absolute top-1/3 left-1/5 w-8 h-8 bg-yellow-200 rounded-full opacity-20 animate-float"
            style={{ animationDelay: "2s" }}
          ></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-white drop-shadow-md">
                  Supporting Children with Cancer & Their Families
                </h1>
                <p className="max-w-[600px] text-white/90 md:text-xl drop-shadow">
                  We provide palliative care, training for healthcare
                  professionals, and resources for families facing pediatric
                  cancer.
                </p>
              </div>
              {/*
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/projects">
                  <Button className="btn-gradient shadow-lg hover:shadow-amber-300/20">
                    Our Initiatives <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/resources">
                  <Button variant="outline" className="border-white text-white hover:bg-white/20 backdrop-blur-sm">
                    Free Resources
                  </Button>
                </Link>
              </div>
              */}
            </div>
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 blur-md"></div>
              <img
                src="/home.jpg"
                alt="Children and healthcare professionals in a supportive environment"
                className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last shadow-lg img-hover"
                width={550}
                height={310}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white bg-pattern-confetti">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl gradient-text">
                Our Impact
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                Together, we're making a difference in the lives of children
                with cancer and their families.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="flex flex-col items-center space-y-2 border rounded-2xl p-8 shadow-sm transform transition-transform hover-lift glass-card">
              <div className="p-3 rounded-full bg-amber-100">
                <Heart className="h-10 w-10 text-amber-500" />
              </div>
              <h3 className="text-3xl font-bold text-amber-500">500+</h3>
              <p className="text-gray-500 dark:text-gray-400 text-center">
                Children Supported
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 border rounded-2xl p-8 shadow-sm transform transition-transform hover-lift glass-card">
              <div className="p-3 rounded-full bg-yellow-100">
                <Users className="h-10 w-10 text-yellow-600" />
              </div>
              <h3 className="text-3xl font-bold text-yellow-600">200+</h3>
              <p className="text-gray-500 dark:text-gray-400 text-center">
                Healthcare Professionals Trained
              </p>
            </div>
            <div className="flex flex-col items-center space-y-2 border rounded-2xl p-8 shadow-sm transform transition-transform hover-lift glass-card">
              <div className="p-3 rounded-full bg-amber-100">
                <Microscope className="h-10 w-10 text-amber-600" />
              </div>
              <h3 className="text-3xl font-bold text-amber-600">15+</h3>
              <p className="text-gray-500 dark:text-gray-400 text-center">
                Research Projects
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Work */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-waves">
          <div className="absolute top-1/4 -right-24 w-64 h-64 bg-yellow-300 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute bottom-1/4 -left-24 w-64 h-64 bg-amber-400 rounded-full opacity-10 blur-3xl"></div>

          {/* Childish design elements */}
          <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-yellow-200 opacity-10 rounded-full animate-float"></div>
          <div
            className="absolute bottom-1/3 left-1/3 w-16 h-16 bg-amber-200 opacity-10 rounded-full animate-float"
            style={{ animationDelay: "1.5s" }}
          ></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl gradient-text">
                Our Initiatives
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                Explore our comprehensive approach to pediatric cancer care and
                support.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {initiatives.map((initiative) => (
              <Link
                href={`/projects/${initiative.slug}`}
                key={initiative.id}
                className="group"
              >
                <div className="flex flex-col h-full overflow-hidden rounded-2xl border bg-white shadow-sm dark:border-gray-800 dark:bg-gray-950 transition-all hover:shadow-lg transform transition-transform card-hover elegant-shadow">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={initiative.image || "/placeholder.svg"}
                      alt={initiative.title}
                      className="object-cover w-full h-full transition-transform group-hover:scale-105"
                      width={400}
                      height={225}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-full group-hover:translate-y-0 transition-transform">
                      <p className="text-sm font-medium">Learn More</p>
                    </div>
                  </div>
                  <div className="flex flex-col space-y-2 p-4 flex-1">
                    <h3 className="text-xl font-bold text-amber-900">
                      {initiative.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 line-clamp-2">
                      {initiative.description}
                    </p>
                    <div className="flex items-center pt-2 mt-auto">
                      <span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold bg-amber-50 text-amber-700 border-amber-200 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-400">
                        {initiative.category}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          {/*
          <div className="flex justify-center mt-8">
            <Link href="/projects">
              <Button
                variant="outline"
                className="group border-amber-500 text-amber-700 hover:bg-amber-50 elegant-shadow"
              >
                View All Initiatives
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
          */}
        </div>
      </section>

      {/* Resources Section 
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white bg-pattern-bubbles">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl gradient-text">
                Free Resources
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                Download helpful guides and tools for families and healthcare
                professionals.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
            {resources.map((resource) => (
              <div key={resource.id} className="group relative">
                <div className="flex flex-col h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-md transform hover-lift elegant-shadow">
                  <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-amber-50 to-yellow-50 flex items-center justify-center p-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-yellow-100 opacity-50"></div>
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <resource.icon className="h-16 w-16 text-amber-500 mb-4" />
                      <h3 className="text-lg font-bold text-amber-900 mb-2">
                        {resource.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-4">
                        {resource.description}
                      </p>
                      <div className="mt-auto">
                        <Button size="sm" className="btn-gradient shadow-md">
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
                  </div>
                </div>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 opacity-0 group-hover:opacity-10 transition-opacity pointer-events-none"></div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <Link href="/resources">
              <Button
                variant="outline"
                className="group border-amber-500 text-amber-700 hover:bg-amber-50 elegant-shadow"
              >
                View All Resources
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
        */}
      {/* Stories Preview Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-gray-100 to-gray-200 relative overflow-hidden">
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-gray-900">
                Stories of Hope
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {stories.slice(0, 3).map((story) => (
              <Link
                href={`/stories/${story.slug}`}
                key={story.id}
                className="group"
              >
                <div className="flex flex-col h-full overflow-hidden rounded-2xl border bg-white shadow-sm transition-all hover:shadow-lg transform transition-transform card-hover elegant-shadow">
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={story.image || "/placeholder.svg"}
                      alt={story.title}
                      className="object-cover w-full h-full transition-transform group-hover:scale-105 img-hover"
                      width={400}
                      height={225}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </div>
                  <div className="flex flex-col space-y-2 p-4 flex-1">
                    <h3 className="text-xl font-bold text-gray-900">
                      {story.title}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 line-clamp-2">
                      {story.excerpt}
                    </p>
                    <div className="flex items-center pt-2 mt-auto">
                      <span className="text-sm text-gray-500">
                        {story.date}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            <Link href="/stories">
              <Button
                variant="outline"
                className="group border-gray-500 text-gray-700 hover:bg-gray-50 elegant-shadow"
              >
                Read More Stories
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 to-yellow-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-zigzag">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-30 blur-3xl animate-pulse-glow"></div>
          <div
            className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-30 blur-3xl animate-pulse-glow"
            style={{ animationDelay: "1.5s" }}
          ></div>

          {/* Childish design elements */}
          <div className="absolute top-10 right-1/4 w-16 h-16 bg-yellow-200 opacity-20 rounded-star animate-float"></div>
          <div
            className="absolute bottom-20 left-1/3 w-12 h-12 bg-amber-200 opacity-20 rounded-full animate-float"
            style={{ animationDelay: "0.5s" }}
          ></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl drop-shadow-md">
                Join Our Mission
              </h2>
              <p className="max-w-[900px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-white/90 drop-shadow">
                Together, we can improve the lives of children with cancer and
                their families.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row mt-4">
              <Link href="/contact">
                <Button className="bg-white text-amber-600 hover:bg-gray-100 font-bold shadow-lg hover:shadow-white/20">
                  Get Involved
                </Button>
              </Link>
              <Link href="/donate">
                <Button
                  variant="outline"
                  className="text-white border-white hover:bg-white/20 backdrop-blur-sm"
                >
                  Donate Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Sample data for initiatives
const initiatives = [
  {
    id: 1,
    slug: "palliative-care",
    title: "Pediatric Palliative Care",
    description:
      "Providing specialized medical care for children with serious illnesses, focusing on relief from symptoms and stress.",
    image: "/ppcare.jpg",
    category: "Patient Care",
  },
  {
    id: 2,
    slug: "healthcare-training",
    title: "Healthcare Professional Training",
    description:
      "Training doctors, nurses, and caregivers in pediatric oncology and palliative care techniques.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Education",
  },
  {
    id: 3,
    slug: "research-projects",
    title: "Pediatric Oncology Research",
    description:
      "Conducting research to improve treatments and outcomes for children with cancer.",
    image: "/placeholder.svg?height=225&width=400",
    category: "Research",
  },
];

// Sample data for resources
const resources = [
  {
    id: 1,
    title: "Nutrition Guide for Children with Cancer",
    description: "Healthy food options to support children during treatment",
    format: "PDF Guide",
    pages: 24,
    icon: BookOpen,
  },
  {
    id: 2,
    title: "Pain Assessment Chart",
    description: "Visual scale to help children communicate pain levels",
    format: "Printable Chart",
    pages: 2,
    icon: Heart,
  },
  {
    id: 3,
    title: "Caregiver Self-Care Guide",
    description: "Tips for parents and caregivers to maintain their wellbeing",
    format: "PDF Guide",
    pages: 18,
    icon: Users,
  },
  {
    id: 4,
    title: "Healthy Recipes Cookbook",
    description: "Kid-friendly recipes to support nutrition during treatment",
    format: "PDF Cookbook",
    pages: 36,
    icon: BookOpen,
  },
];

// Sample data for stories
const stories = [
  {
    id: 1,
    slug: "emmas-journey",
    title: "Puppet Show",
    excerpt:
      "An interactive puppet show designed to help children express emotions, understand their experiences, and find comfort through play.",
    image: "/interactive puppet.jpg",
  },
  {
    id: 2,
    slug: "the-rodriguez-family",
    title: "Drawing Session",
    excerpt:
      "A creative drawing session where children express their feelings, build confidence, and find joy through art and imagination.",
    image: "/drawingsession.jpg",
  },
  {
    id: 3,
    slug: "dr-patel-perspective",
    title: "Play Time",
    excerpt:
      "Conducted therapy offers children a safe and comforting space to heal emotionally, express their feelings, and rediscover moments of laughter and hope amid treatment.",
    image: "/playtime.jpg",
  },
];
