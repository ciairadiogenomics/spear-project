import Link from "next/link";
import {
  ArrowRight,
  Award,
  Clock,
  Heart,
  Linkedin,
  Mail,
  Twitter,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-dots">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-amber-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Spear Foundation
                </h1>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 blur-sm"></div>
              <img
                src="/about/about.jpg"
                alt="Our team working in the field"
                className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last shadow-lg"
                width={550}
                height={310}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="absolute inset-0 bg-pattern-confetti opacity-10"></div>
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-transparent bg-clip-text">
                Our Mission
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                Spear is dedicated to providing compassionate palliative care
                for children living with cancer, ensuring comfort, dignity, and
                emotional support for both terminal and non-terminal patients.
                We work hand in hand with families and healthcare teams to
                manage pain, ease distress, and nurture hope throughout the
                journey of illness. Our mission is to bring warmth,
                understanding, and quality of life to every child in our care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden bg-pattern-waves">
          <div className="absolute top-1/4 -right-24 w-64 h-64 bg-yellow-300 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute bottom-1/4 -left-24 w-64 h-64 bg-amber-400 rounded-full opacity-10 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex justify-center">
            <div className="relative w-full max-w-3xl">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 blur-sm" />
              <img
                src="/about/about2.jpg"
                alt="Founders of SPEAR Foundation"
                className="relative mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center w-full shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text">
                Our Team
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center group relative"
              >
                <div className="relative w-32 h-32 mb-4 overflow-hidden">
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity"></div>
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="rounded-full object-cover w-full h-full relative z-10 transform transition-transform group-hover:scale-105"
                  />
                </div>
                <h3 className="text-xl font-bold">{member.name}</h3>
                <p className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text font-medium">
                  {member.role}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                  {member.bio}
                </p>

                {/* Social links that appear on hover */}
                <div className="absolute -bottom-2 left-0 right-0 flex justify-center gap-2 opacity-0 group-hover:opacity-100 group-hover:bottom-0 transition-all duration-300">
                  <a
                    href="#"
                    className="bg-purple-100 p-2 rounded-full text-purple-600 hover:bg-purple-200 transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    className="bg-purple-100 p-2 rounded-full text-purple-600 hover:bg-purple-200 transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    className="bg-purple-100 p-2 rounded-full text-purple-600 hover:bg-purple-200 transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Partners 
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -right-24 w-64 h-64 bg-yellow-300 rounded-full opacity-10 blur-3xl"></div>
          <div className="absolute bottom-1/4 -left-24 w-64 h-64 bg-pink-400 rounded-full opacity-10 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text">
                Our Partners
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                We collaborate with organizations around the world to maximize
                our impact.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center mt-12">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center p-4 group"
              >
                <div className="relative">
                  <div className="absolute -inset-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 blur-sm transition-opacity"></div>
                  <img
                    src={`/placeholder.svg?height=80&width=180&text=Partner+${partner}`}
                    alt={`Partner ${partner}`}
                    className="max-h-12 opacity-70 group-hover:opacity-100 transition-opacity relative z-10"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      */}

      {/* Call to Action 
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-pink-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Join Our Mission
              </h2>
              <p className="max-w-[900px] md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed text-white/80">
                There are many ways to get involved and support our work around
                the world.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row mt-4">
              <Link href="/contact">
                <Button className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 font-bold">
                  Contact Us
                </Button>
              </Link>
              <Link href="/projects">
                <Button
                  variant="outline"
                  className="text-white border-white hover:bg-white/20"
                >
                  Explore Projects <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>*/}
    </div>
  );
}

// Sample data - replace with your actual team members
const teamMembers = [
  {
    name: "Dr. Zannat Ara",
    role: "Golden worriers (PPC unit in PHO,DMCH)",
    bio: "Pediatric palliative care consultation  alongside Pediatric cancer management in multidisciplinary team",
    image: "/about/zannatara.png",
  },
  {
    name: "RAFAYET ARA",
    role: "Democracywatch",
    bio: "Provide emotional support through puppetry and collaborate on nutrition care for children with cancer.",
    image: "/about/RAFAYET.jpg",
  },
  {
    name: "Rokeya Akther Sinthiya",
    role: "Nutritionist",
    bio: "Provide cancer-related nutritional support and information.",
    image: "/about/Sinthiya.jpg",
  },
  {
    name: "Aysha Siddiqua",
    role: "Research Assistant",
    bio: "Research Assistant supporting nutritional care for children with cancer.",
    image: "/about/Aysha.jpg",
  },
  {
    name: "Md Emran khan",
    role: "Finance and admin officer",
    bio: "Puppeteer providing comfort, joy, and emotional support to children with cancer through creative play and storytelling.",
    image: "/about/Emran.jpg",
  },
  {
    name: "Raad Wrik Hassan",
    role: "Volunteer",
    bio: "Volunteer and Event Management member at SPEAR, organizing initiatives that support and bring joy to children with cancer and their families.",
    image: "/about/Raad .jpg",
  },
];
