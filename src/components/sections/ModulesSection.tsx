"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  CalendarCheck,
  LogIn,
  Wallet,
  BarChart3,
  Sparkles,
  Users,
  DollarSign,
  Hotel,
  FileText,
  Settings,
  CheckCircle2,
} from "lucide-react";

const modules = [
  {
    id: "reservations",
    icon: CalendarCheck,
    title: "Reservations",
    subtitle: "Complete booking lifecycle",
    description:
      "End-to-end reservation management with a 4-step guided workflow. From initial booking through confirmation, room assignment, and payment processing.",
    features: [
      "Multi-step reservation wizard",
      "Rate matrix integration",
      "Automated confirmation emails",
      "Overbooking protection",
      "Group & corporate bookings",
      "Cancellation policies",
    ],
    gradient: "from-blue-500 to-blue-600",
    bg: "bg-blue-50",
    text: "text-blue-600",
  },
  {
    id: "frontdesk",
    icon: LogIn,
    title: "Front Desk",
    subtitle: "Streamlined guest operations",
    description:
      "Efficient check-in and check-out workflows with real-time room availability. Handle walk-ins, early arrivals, and late check-outs with ease.",
    features: [
      "Quick check-in / check-out",
      "Room assignment & swaps",
      "Walk-in management",
      "Guest ID verification",
      "Key card integration ready",
      "Real-time room status board",
    ],
    gradient: "from-emerald-500 to-emerald-600",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
  {
    id: "cashiering",
    icon: Wallet,
    title: "Billing & Cashiering",
    subtitle: "Financial operations hub",
    description:
      "Complete financial management with folio-based billing, split charges, multiple payment methods, and automated end-of-day processing.",
    features: [
      "Folio management",
      "Split billing & transfers",
      "Multi-payment methods",
      "Tax calculation engine",
      "End-of-day reports",
      "Receipt generation",
    ],
    gradient: "from-violet-500 to-violet-600",
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
  {
    id: "rates",
    icon: DollarSign,
    title: "Rate Management",
    subtitle: "Dynamic pricing control",
    description:
      "Flexible rate plan management with seasonal overrides, package components, bulk updates, and a visual rate matrix for easy configuration.",
    features: [
      "Rate plans & rate types",
      "Seasonal rate overrides",
      "Package components",
      "Bulk rate updates",
      "Rate comparison tools",
      "Revenue analytics",
    ],
    gradient: "from-amber-500 to-amber-600",
    bg: "bg-amber-50",
    text: "text-amber-600",
  },
  {
    id: "housekeeping",
    icon: Sparkles,
    title: "Housekeeping",
    subtitle: "Room maintenance tracking",
    description:
      "Manage room cleaning schedules, assign tasks to staff, track maintenance requests, and ensure every room meets your quality standards.",
    features: [
      "Room status tracking",
      "Task assignment",
      "Maintenance requests",
      "Priority management",
      "Inspection checklists",
      "Staff workload view",
    ],
    gradient: "from-pink-500 to-pink-600",
    bg: "bg-pink-50",
    text: "text-pink-600",
  },
  {
    id: "guests",
    icon: Users,
    title: "Guest Management",
    subtitle: "Guest relationship hub",
    description:
      "Build comprehensive guest profiles with stay history, preferences, special requests, and VIP/loyalty program tracking.",
    features: [
      "Guest profiles & history",
      "VIP & loyalty tracking",
      "Corporate accounts",
      "Guest preferences",
      "Communication log",
      "Advanced search & filters",
    ],
    gradient: "from-cyan-500 to-cyan-600",
    bg: "bg-cyan-50",
    text: "text-cyan-600",
  },
  {
    id: "reports",
    icon: BarChart3,
    title: "Reports & Analytics",
    subtitle: "Data-driven insights",
    description:
      "Comprehensive dashboards with real-time KPIs including occupancy, ADR, RevPAR, revenue trends, and per-property breakdowns.",
    features: [
      "Real-time dashboards",
      "Occupancy analytics",
      "Revenue tracking (ADR/RevPAR)",
      "Per-hotel statistics",
      "Activity logs & audit trail",
      "Export to Excel/PDF",
    ],
    gradient: "from-indigo-500 to-indigo-600",
    bg: "bg-indigo-50",
    text: "text-indigo-600",
  },
  {
    id: "multihotel",
    icon: Hotel,
    title: "Multi-Property",
    subtitle: "Centralized management",
    description:
      "Manage your entire hotel portfolio from one dashboard. Onboard new properties with a guided wizard, manage staff across locations.",
    features: [
      "Multi-hotel dashboard",
      "Centralized reporting",
      "Staff management",
      "Guided property onboarding",
      "Role-based access control",
      "Cross-property analytics",
    ],
    gradient: "from-rose-500 to-rose-600",
    bg: "bg-rose-50",
    text: "text-rose-600",
  },
];

export function ModulesSection() {
  const [activeModule, setActiveModule] = useState(modules[0].id);
  const active = modules.find((m) => m.id === activeModule) || modules[0];

  return (
    <section id="modules" className="section-padding gradient-bg-light">
      <div className="container-wide">
        <SectionHeading
          badge="Modules"
          title="Powerful modules for every department"
          subtitle="Each module is carefully crafted to handle specific hotel operations while working seamlessly together as a unified system."
        />

        <div className="mt-16 md:mt-20">
          {/* Module Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {modules.map((module) => (
              <button
                key={module.id}
                onClick={() => setActiveModule(module.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
                  activeModule === module.id
                    ? `bg-gradient-to-r ${module.gradient} text-white shadow-lg`
                    : "bg-white text-gray-600 hover:bg-gray-50 border border-gray-200 hover:border-gray-300"
                )}
              >
                <module.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{module.title}</span>
              </button>
            ))}
          </div>

          {/* Active Module Content */}
          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: Info */}
              <div className="p-8 md:p-12 lg:p-16">
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${active.gradient} flex items-center justify-center shadow-lg mb-6`}
                >
                  <active.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-2xl md:text-3xl font-bold text-navy-900 mb-2">
                  {active.title}
                </h3>
                <p className={`text-sm font-semibold ${active.text} mb-4`}>
                  {active.subtitle}
                </p>
                <p className="text-gray-600 leading-relaxed mb-8">
                  {active.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {active.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2.5 text-sm text-gray-700"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 ${active.text} flex-shrink-0`}
                      />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Visual Mockup */}
              <div
                className={`${active.bg} p-8 md:p-12 lg:p-16 flex items-center justify-center`}
              >
                <div className="w-full max-w-md">
                  {/* Mock Dashboard UI */}
                  <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
                    {/* Mock toolbar */}
                    <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-b border-gray-200">
                      <div className="flex gap-1.5">
                        <div className="w-3 h-3 rounded-full bg-red-400" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        <div className="w-3 h-3 rounded-full bg-green-400" />
                      </div>
                      <div className="flex-1 mx-4">
                        <div className="h-6 bg-gray-200 rounded-md max-w-[200px] mx-auto" />
                      </div>
                    </div>
                    {/* Mock content */}
                    <div className="p-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${active.gradient} flex items-center justify-center`}
                        >
                          <active.icon className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="h-4 bg-gray-200 rounded w-32 mb-1" />
                          <div className="h-3 bg-gray-100 rounded w-24" />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className={`${active.bg} rounded-xl p-3 text-center`}
                          >
                            <div
                              className={`text-xl font-bold ${active.text}`}
                            >
                              {i === 1 ? "94%" : i === 2 ? "$189" : "142"}
                            </div>
                            <div className="text-[10px] text-gray-500 mt-1">
                              {i === 1
                                ? "Occupancy"
                                : i === 2
                                  ? "ADR"
                                  : "Bookings"}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="space-y-2">
                        {[1, 2, 3, 4].map((i) => (
                          <div
                            key={i}
                            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50"
                          >
                            <div className="w-8 h-8 rounded-lg bg-gray-100" />
                            <div className="flex-1">
                              <div className="h-3 bg-gray-200 rounded w-3/4 mb-1" />
                              <div className="h-2 bg-gray-100 rounded w-1/2" />
                            </div>
                            <div
                              className={`h-6 ${active.bg} rounded-full px-2 flex items-center`}
                            >
                              <div
                                className={`h-2 ${active.text} rounded w-10 text-[8px] font-bold`}
                              >
                                Active
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

