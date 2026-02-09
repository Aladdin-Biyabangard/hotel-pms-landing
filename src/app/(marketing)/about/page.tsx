import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Users,
  Globe,
  Award,
  Lightbulb,
  Shield,
  Rocket,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about HotelPMS — our mission to modernize hotel operations and empower hospitality professionals worldwide.",
};

const values = [
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We constantly push boundaries to deliver cutting-edge solutions that keep our customers ahead of the competition.",
  },
  {
    icon: Heart,
    title: "Customer Obsession",
    description:
      "Every feature we build starts with a real problem our customers face. Their success is our success.",
  },
  {
    icon: Shield,
    title: "Trust & Security",
    description:
      "We take data protection seriously. Enterprise-grade security is not an add-on — it's built into our DNA.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "We work as one team — with each other and with our customers — to deliver exceptional results.",
  },
  {
    icon: Rocket,
    title: "Simplicity",
    description:
      "Powerful doesn't have to mean complicated. We strive for elegant simplicity in everything we design.",
  },
  {
    icon: Globe,
    title: "Global Mindset",
    description:
      "Hotels are universal. We build for the world — supporting multiple currencies, languages, and standards.",
  },
];

const milestones = [
  { year: "2024", title: "Founded", description: "HotelPMS was born from a simple idea: hotels deserve better software." },
  { year: "2024", title: "First 50 Hotels", description: "Within 6 months, 50 hotels across 8 countries trusted us with their operations." },
  { year: "2025", title: "Series A Funding", description: "Raised $12M to accelerate product development and global expansion." },
  { year: "2025", title: "500+ Hotels", description: "Crossed the 500-hotel milestone spanning 30+ countries worldwide." },
  { year: "2026", title: "Enterprise Launch", description: "Launched enterprise features including multi-property and custom integrations." },
];

const teamStats = [
  { value: "50+", label: "Team Members" },
  { value: "12", label: "Countries Represented" },
  { value: "15+", label: "Years Avg. Experience" },
  { value: "100%", label: "Remote-First" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/90 text-sm font-medium mb-8">
            <Award className="w-4 h-4" />
            About HotelPMS
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl mx-auto">
            We&apos;re on a mission to modernize hospitality
          </h1>
          <p className="text-lg md:text-xl text-blue-100/80 max-w-2xl mx-auto">
            Built by a team of hospitality veterans and technology experts who believe
            every hotel — from boutique to enterprise — deserves world-class
            management software.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-brand-50 to-white rounded-2xl border border-brand-100 p-10">
              <div className="w-14 h-14 bg-brand-600 text-white rounded-2xl flex items-center justify-center mb-6">
                <Target className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To empower every hotel with intuitive, powerful technology that simplifies
                operations, maximizes revenue, and creates exceptional guest experiences —
                regardless of size or budget.
              </p>
            </div>
            <div className="bg-gradient-to-br from-accent-50 to-white rounded-2xl border border-accent-100 p-10">
              <div className="w-14 h-14 bg-accent-600 text-white rounded-2xl flex items-center justify-center mb-6">
                <Eye className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-bold text-navy-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                A world where every hotel — from a 10-room guesthouse to a 1000-room resort —
                has access to enterprise-grade property management technology that was
                previously only available to the largest chains.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-16 bg-navy-900">
        <div className="container-wide">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {teamStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding gradient-bg-light">
        <div className="container-wide">
          <SectionHeading
            badge="Our Values"
            title="What drives us every day"
            subtitle="These core values guide every decision we make, every feature we build, and every interaction we have."
          />
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value) => (
              <div key={value.title} className="bg-white rounded-2xl border border-gray-100 p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="w-12 h-12 bg-brand-50 text-brand-600 rounded-xl flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-navy-900 mb-2">{value.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding bg-white">
        <div className="container-wide">
          <SectionHeading
            badge="Our Journey"
            title="Milestones that shaped us"
            subtitle="From a small idea to a global platform serving 500+ hotels."
          />
          <div className="mt-16 max-w-3xl mx-auto">
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-brand-200" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <div key={index} className="relative pl-16">
                    <div className="absolute left-4 top-1 w-5 h-5 rounded-full bg-brand-600 border-4 border-brand-100" />
                    <div className="text-xs font-bold text-brand-600 uppercase tracking-wider mb-1">{milestone.year}</div>
                    <h3 className="text-lg font-bold text-navy-900 mb-1">{milestone.title}</h3>
                    <p className="text-sm text-gray-600">{milestone.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding-sm bg-white">
        <div className="container-narrow">
          <div className="rounded-3xl gradient-bg-primary p-12 md:p-16 text-center overflow-hidden relative">
            <div className="absolute inset-0">
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Want to join our story?</h2>
              <p className="text-blue-100/80 mb-8 max-w-lg mx-auto">
                Whether you&apos;re looking to transform your hotel operations or join our team,
                we&apos;d love to hear from you.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact">
                  <Button variant="white" size="lg">
                    Get in Touch
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


