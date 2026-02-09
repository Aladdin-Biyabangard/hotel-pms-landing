"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CalendarCheck,
  BedDouble,
  CreditCard,
  BarChart3,
  Users,
  Shield,
  Sparkles,
  Globe,
  Zap,
  Clock,
  Smartphone,
  Lock,
} from "lucide-react";

const features = [
  {
    icon: CalendarCheck,
    title: "Smart Reservations",
    description:
      "Manage bookings from multiple channels in one place. Real-time availability, automated confirmations, and intelligent overbooking protection.",
    color: "bg-blue-50 text-blue-600",
    borderColor: "border-blue-100",
  },
  {
    icon: BedDouble,
    title: "Front Desk Operations",
    description:
      "Streamlined check-in/check-out, room assignments, guest profiles, and real-time room status updates for seamless daily operations.",
    color: "bg-emerald-50 text-emerald-600",
    borderColor: "border-emerald-100",
  },
  {
    icon: CreditCard,
    title: "Billing & Cashiering",
    description:
      "Comprehensive folio management, split billing, automated charges, multi-currency support, and end-of-day financial reporting.",
    color: "bg-violet-50 text-violet-600",
    borderColor: "border-violet-100",
  },
  {
    icon: BarChart3,
    title: "Revenue Analytics",
    description:
      "Real-time dashboards with occupancy rates, ADR, RevPAR, and revenue trends. Make data-driven decisions to maximize profitability.",
    color: "bg-amber-50 text-amber-600",
    borderColor: "border-amber-100",
  },
  {
    icon: Sparkles,
    title: "Housekeeping Management",
    description:
      "Track room cleaning status, assign tasks, manage maintenance requests, and ensure every room meets your quality standards.",
    color: "bg-pink-50 text-pink-600",
    borderColor: "border-pink-100",
  },
  {
    icon: Users,
    title: "Guest Management",
    description:
      "Complete guest profiles with stay history, preferences, VIP tags, and corporate accounts. Build lasting guest relationships.",
    color: "bg-cyan-50 text-cyan-600",
    borderColor: "border-cyan-100",
  },
  {
    icon: Shield,
    title: "Rate Management",
    description:
      "Flexible rate plans, seasonal pricing, package components, rate overrides, and bulk updates. Full control over your pricing strategy.",
    color: "bg-rose-50 text-rose-600",
    borderColor: "border-rose-100",
  },
  {
    icon: Globe,
    title: "Multi-Property Support",
    description:
      "Manage multiple hotels from a single dashboard. Centralized reporting, shared guest databases, and unified rate management.",
    color: "bg-indigo-50 text-indigo-600",
    borderColor: "border-indigo-100",
  },
  {
    icon: Zap,
    title: "API Integrations",
    description:
      "Connect with OTAs, payment gateways, accounting software, and third-party services through our powerful REST API.",
    color: "bg-orange-50 text-orange-600",
    borderColor: "border-orange-100",
  },
  {
    icon: Clock,
    title: "Real-Time Updates",
    description:
      "Instant synchronization across all devices and users. No more double bookings or stale data — everything stays in sync.",
    color: "bg-teal-50 text-teal-600",
    borderColor: "border-teal-100",
  },
  {
    icon: Smartphone,
    title: "Mobile Responsive",
    description:
      "Access your PMS from any device. Manage operations on the go with our fully responsive interface optimized for tablets and phones.",
    color: "bg-sky-50 text-sky-600",
    borderColor: "border-sky-100",
  },
  {
    icon: Lock,
    title: "Enterprise Security",
    description:
      "Role-based access control, two-factor authentication, JWT security, audit logs, and GDPR compliance. Your data is always safe.",
    color: "bg-slate-50 text-slate-600",
    borderColor: "border-slate-100",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="section-padding bg-white">
      <div className="container-wide">
        <SectionHeading
          badge="Features"
          title="Everything you need to run your hotel"
          subtitle="A comprehensive suite of tools designed specifically for the hospitality industry. From reservations to revenue management, we've got you covered."
        />

        <div className="mt-16 md:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group relative p-6 rounded-2xl border ${feature.borderColor} bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}
            >
              <div
                className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
              >
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-navy-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

