"use client";

import type React from "react";

import { useState } from "react";
import { Mail, MapPin, Phone, ChevronDown, Facebook } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

export default function ContactPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    inquiryType: "",
  });

  const [expandedFaqs, setExpandedFaqs] = useState<number[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value: string) => {
    setFormData((prev) => ({ ...prev, inquiryType: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);

    // Show success toast
    toast({
      title: "Message Sent",
      description: "Thank you for contacting us. We'll respond shortly.",
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
      inquiryType: "",
    });
  };

  const toggleFaq = (index: number) => {
    setExpandedFaqs((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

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
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                Contact Us
              </h1>
              <p className="max-w-[700px] text-white/80 md:text-xl/relaxed">
                Have questions or want to get involved? We'd love to hear from
                you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}

      <section className="relative w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-white to-amber-50">
        <div className="absolute inset-0 bg-pattern-dots opacity-10"></div>
        <div className="container px-4 md:px-6">
          <div className="flex justify-center">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-400 text-transparent bg-clip-text">
                  Get in Touch
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  Whether you're interested in our projects, want to volunteer,
                  or have questions about our work, we're here to help.
                </p>
              </div>
              <div className="space-y-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61581963147740"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start space-x-4 p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 transform transition-transform hover:scale-105 hover:shadow-md"
                >
                  <Facebook className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-blue-800">
                      Spear Foundation
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Follow us on Facebook to stay updated with our latest work
                      and events.
                    </p>
                  </div>
                </a>

                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gradient-to-r from-pink-50 to-purple-50 border border-pink-100 transform transition-transform hover:scale-105 hover:shadow-md">
                  <MapPin className="h-5 w-5 text-pink-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-purple-700">Address</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Adabor
                      <br />
                      Dhaka, Bangladesh
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 transform transition-transform hover:scale-105 hover:shadow-md">
                  <Mail className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-purple-700">Email</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      foundationspear@gmail.com
                      <br />
                    </p>
                  </div>
                </div>
                {/*
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-blue-50 border border-indigo-100 transform transition-transform hover:scale-105 hover:shadow-md">
                  <Phone className="h-5 w-5 text-indigo-500 mt-0.5" />
                  <div>
                    <h3 className="font-medium text-purple-700">Phone</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      +1 (555) 123-4567
                      <br />
                      Mon-Fri from 9am to 5pm EST
                    </p>
                  </div>
                </div>*/}
              </div>
              {/*
              <div className="mt-8 p-6 rounded-2xl bg-white shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-purple-700">Office Hours</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  Monday - Friday: 9:00 AM - 5:00 PM EST
                  <br />
                  Saturday - Sunday: Closed
                </p>
              </div>*/}
            </div>

            {/* Contact Form */}
            {/*<div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-transparent bg-clip-text">
                  Send Us a Message
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-6 p-6 rounded-2xl bg-white shadow-sm">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-purple-700">
                      Your Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder="John Doe"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="border-purple-200 focus:border-purple-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-purple-700">
                      Your Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="border-purple-200 focus:border-purple-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="inquiryType" className="text-purple-700">
                    Inquiry Type
                  </Label>
                  <Select value={formData.inquiryType} onValueChange={handleSelectChange}>
                    <SelectTrigger className="border-purple-200 focus:border-purple-500">
                      <SelectValue placeholder="Select an inquiry type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="general">General Inquiry</SelectItem>
                      <SelectItem value="volunteer">Volunteer Opportunities</SelectItem>
                      <SelectItem value="donate">Donation Information</SelectItem>
                      <SelectItem value="partnership">Partnership Opportunities</SelectItem>
                      <SelectItem value="media">Media Inquiry</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-purple-700">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="How can we help you?"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="border-purple-200 focus:border-purple-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-purple-700">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Please provide details about your inquiry..."
                    required
                    className="min-h-[150px] border-purple-200 focus:border-purple-500"
                    value={formData.message}
                    onChange={handleChange}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white border-none"
                >
                  Send Message
                </Button>
              </form>
            </div>*/}
          </div>
        </div>
      </section>

      {/* FAQ Section 
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-pink-400 rounded-full opacity-20 blur-3xl"></div>
        </div>
        <div className="container px-4 md:px-6 relative z-10">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Frequently Asked Questions</h2>
              <p className="max-w-[700px] text-white/80 md:text-xl/relaxed">
                Find answers to common questions about our organization and work.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:gap-8 md:grid-cols-2 lg:gap-10 mt-8">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="space-y-2 bg-white/10 p-6 rounded-2xl backdrop-blur-sm cursor-pointer group"
                onClick={() => toggleFaq(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">{faq.question}</h3>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-300 ${expandedFaqs.includes(index) ? "rotate-180" : ""}`}
                  />
                </div>
                <div
                  className={`overflow-hidden transition-all duration-300 ${expandedFaqs.includes(index) ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}
                >
                  <p className="text-white/80 pt-2">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>*/}
    </div>
  );
}

// Sample FAQs - replace with your actual FAQs
const faqs = [
  {
    question: "How can I volunteer with GreenImpact?",
    answer:
      "We offer various volunteer opportunities both in the field and remotely. Visit our Volunteer page to learn about current opportunities and submit an application.",
  },
  {
    question: "How is my donation used?",
    answer:
      "We're committed to transparency. At least 85% of all donations go directly to our programs, with the remainder covering essential administrative and fundraising costs.",
  },
  {
    question: "Can I specify which project my donation supports?",
    answer:
      "Yes, you can designate your donation to a specific project or program area. Simply indicate your preference when making your donation.",
  },
  {
    question: "Does GreenImpact offer internships?",
    answer:
      "Yes, we offer internships throughout the year in various departments. Check our Careers page for current opportunities.",
  },
  {
    question: "How can my organization partner with GreenImpact?",
    answer:
      "We collaborate with businesses, foundations, and other nonprofits. Contact our Partnerships team to discuss potential collaboration opportunities.",
  },
  {
    question: "Where does GreenImpact currently work?",
    answer:
      "We currently implement projects in over 25 countries across Africa, Asia, Latin America, and the Caribbean. Visit our Projects page to learn more.",
  },
];
