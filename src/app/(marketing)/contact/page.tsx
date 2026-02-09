"use client";

import { ContactForm, ContactInfoSidebar } from "@/components/contact";
import { MessageSquare, Calendar, Headphones } from "lucide-react";

const contactMethods = [
  {
    icon: MessageSquare,
    title: "Request a Demo",
    description: "See HotelPMS in action with a personalized walkthrough.",
    color: "bg-brand-50 text-brand-600",
  },
  {
    icon: Headphones,
    title: "Talk to Sales",
    description: "Discuss pricing, features, and find the right plan for you.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Calendar,
    title: "Book a Call",
    description: "Schedule a 30-minute call with our hospitality experts.",
    color: "bg-violet-50 text-violet-600",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl text-blue-100/80 max-w-2xl mx-auto">
            Ready to transform your hotel operations? Request a demo, talk to
            our team, or start your free trial today.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
            <path
              d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
              fill="#f9fafb"
            />
          </svg>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-gray-50">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contactMethods.map((method) => (
              <div
                key={method.title}
                className="bg-white rounded-2xl border border-gray-200 p-8 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div
                  className={`w-14 h-14 ${method.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}
                >
                  <method.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">
                  {method.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            <ContactForm />
            <ContactInfoSidebar />
          </div>
        </div>
      </section>
    </>
  );
}
