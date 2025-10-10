import type React from "react";
import Link from "next/link";
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  ChevronDown,
} from "lucide-react";

import { ThemeProvider } from "@/components/theme-provider";
import { Button } from "@/components/ui/button";
import "./globals.css";

// Using a warm, friendly font
import { Outfit } from "next/font/google";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata = {
  title: "Hope & Healing - Pediatric Cancer Support",
  description:
    "Supporting children with cancer and their families through care, training, and research",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${outfit.className} min-h-screen w-full overflow-x-clip antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex flex-col min-h-screen">
            <header className="border-b bg-gradient-to-r from-amber-500 to-yellow-400 text-white">
              <div className="container flex h-16 items-center px-4 md:px-6">
                <Link href="/" className="flex items-center gap-2">
                  <img
                    src="/logo.png" // or "/logo.png"
                    alt="Spear Foundation Logo"
                    className="h-12 w-auto"
                  />
                  <span className="text-xl font-bold">Spear Foundation</span>
                </Link>
                <nav className="ml-auto flex gap-4 sm:gap-6">
                  <Link
                    href="/"
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    Home
                  </Link>
                  <div className="relative group">
                    <Link
                      href="/projects"
                      className="text-sm font-medium hover:underline underline-offset-4 flex items-center gap-1"
                    >
                      Our Work
                      <ChevronDown className="h-4 w-4 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
                    </Link>
                    <div className="absolute left-0 top-full mt-1 w-64 bg-white dark:bg-gray-900 rounded-md shadow-lg border border-amber-200 dark:border-gray-700 overflow-hidden z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top scale-95 group-hover:scale-100">
                      <div className="py-1">
                        <Link
                          href="/projects?category=palliative-care"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-800"
                        >
                          Palliative Care
                        </Link>
                        <Link
                          href="/projects?category=training"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-800"
                        >
                          Healthcare Training
                        </Link>
                        <Link
                          href="/projects?category=research"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-800"
                        >
                          Research Projects
                        </Link>
                        <Link
                          href="/projects?category=support"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-800"
                        >
                          Family Support
                        </Link>
                      </div>
                    </div>
                  </div>
                  {/*
                  <div className="relative group">
                    <Link
                      href="/resources"
                      className="text-sm font-medium hover:underline underline-offset-4 flex items-center gap-1"
                    >
                      Resources
                      <ChevronDown className="h-4 w-4 opacity-70 group-hover:rotate-180 transition-transform duration-200" />
                    </Link>
                    <div className="absolute left-0 top-full mt-1 w-64 bg-white dark:bg-gray-900 rounded-md shadow-lg border border-amber-200 dark:border-gray-700 overflow-hidden z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top scale-95 group-hover:scale-100">
                      <div className="py-1">
                        <Link
                          href="/resources/for-parents"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-800"
                        >
                          For Parents & Caregivers
                        </Link>
                        <Link
                          href="/resources/for-healthcare"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-800"
                        >
                          For Healthcare Professionals
                        </Link>
                        <Link
                          href="/resources/nutrition"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-800"
                        >
                          Nutrition Guides
                        </Link>
                        <Link
                          href="/resources/pain-management"
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-amber-50 dark:hover:bg-gray-800"
                        >
                          Pain Management
                        </Link>
                      </div>
                    </div>
                  </div>*/}
                  {/*
                  <Link
                    href="/stories"
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    Stories
                  </Link>
                  */}
                  {/*
                  <Link
                    href="/team"
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    Our Team
                  </Link>
                  */}
                  <Link
                    href="/about"
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/contact"
                    className="text-sm font-medium hover:underline underline-offset-4"
                  >
                    Contact
                  </Link>

                  {/* New Molecular Labs Button */}
                  {/*
                  <Link
                    href="/molecular-labs"
                    className="text-sm font-medium bg-amber-800 text-white px-3 py-1 rounded-full hover:bg-amber-700 transition-colors"
                  >
                    Molecular Labs
                  </Link>
                  */}
                </nav>
                {/*
                <div className="ml-4">
                  <Link href="/donate">
                    <Button className="bg-amber-800 text-white hover:bg-amber-700 font-bold">
                      Donate
                    </Button>
                  </Link>
                </div>
                */}
              </div>
            </header>
            <main className="flex-1">{children}</main>
            <footer className="border-t py-6 md:py-8 bg-gradient-to-r from-amber-500 to-yellow-400 text-white">
              <div className="container flex flex-col gap-4 px-4 md:px-6 md:flex-row md:gap-8">
                <div className="flex flex-col gap-2 md:gap-4 md:w-1/3">
                  <Link href="/" className="flex items-center gap-2">
                    <span className="text-xl font-bold">Spear Foundation</span>
                  </Link>
                  <p className="text-sm text-white/80">
                    Supporting children with cancer and their families through
                    care, training, and research.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8 md:flex-1">
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Navigation</h4>
                    <ul className="space-y-1 text-sm">
                      <li>
                        <Link
                          href="/"
                          className="text-white/80 hover:underline"
                        >
                          Home
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/projects"
                          className="text-white/80 hover:underline"
                        >
                          Our Work
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/resources"
                          className="text-white/80 hover:underline"
                        >
                          Resources
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/stories"
                          className="text-white/80 hover:underline"
                        >
                          Stories
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/team"
                          className="text-white/80 hover:underline"
                        >
                          Our Team
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/molecular-labs"
                          className="text-white/80 hover:underline"
                        >
                          Molecular Labs
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Get Involved</h4>
                    <ul className="space-y-1 text-sm">
                      <li>
                        <Link
                          href="/donate"
                          className="text-white/80 hover:underline"
                        >
                          Donate
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/volunteer"
                          className="text-white/80 hover:underline"
                        >
                          Volunteer
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/partner"
                          className="text-white/80 hover:underline"
                        >
                          Partner With Us
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-sm font-medium">Contact</h4>
                    <ul className="space-y-1 text-sm">
                      <li className="text-white/80">123 Hope Street</li>
                      <li className="text-white/80">New York, NY 10001</li>
                      <li className="text-white/80">info@hopeandhealing.org</li>
                      <li className="text-white/80">+1 (555) 123-4567</li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="container flex flex-col gap-4 px-4 py-4 md:px-6 md:flex-row md:items-center border-t border-white/20 mt-6">
                <div className="text-sm text-white/80">
                  © 2025 Hope & Healing. All rights reserved.
                </div>
                <div className="flex gap-4 md:ml-auto">
                  <Link href="#" className="text-white/80 hover:text-white">
                    <Facebook className="h-5 w-5" />
                    <span className="sr-only">Facebook</span>
                  </Link>
                  <Link href="#" className="text-white/80 hover:text-white">
                    <Twitter className="h-5 w-5" />
                    <span className="sr-only">Twitter</span>
                  </Link>
                  <Link href="#" className="text-white/80 hover:text-white">
                    <Instagram className="h-5 w-5" />
                    <span className="sr-only">Instagram</span>
                  </Link>
                  <Link href="#" className="text-white/80 hover:text-white">
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                  </Link>
                </div>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
console.log("Layout loaded");
