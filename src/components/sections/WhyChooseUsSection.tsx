import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  Rocket,
  HeartHandshake,
  TrendingUp,
  CloudCog,
  Clock4,
  ShieldCheck,
} from "lucide-react";

const reasons = [
  {
    icon: Rocket,
    title: "Lightning Fast Setup",
    description:
      "Get up and running in minutes, not months. Our guided onboarding wizard walks you through hotel setup, room configuration, and rate management step-by-step.",
    stat: "< 30 min",
    statLabel: "Setup time",
  },
  {
    icon: CloudCog,
    title: "Cloud-Native Architecture",
    description:
      "Built on modern cloud infrastructure with auto-scaling, 99.9% uptime guarantee, and zero-downtime deployments. No hardware to maintain.",
    stat: "99.9%",
    statLabel: "Uptime SLA",
  },
  {
    icon: HeartHandshake,
    title: "Dedicated Support",
    description:
      "Our hospitality experts are available 24/7. Get personalized onboarding, training, and ongoing support from people who understand hotels.",
    stat: "24/7",
    statLabel: "Support",
  },
  {
    icon: TrendingUp,
    title: "Revenue Optimization",
    description:
      "Intelligent rate management tools help you optimize pricing, increase occupancy, and maximize RevPAR. Data-driven decisions made easy.",
    stat: "23%",
    statLabel: "Revenue increase",
  },
  {
    icon: Clock4,
    title: "Time Savings",
    description:
      "Automate repetitive tasks like confirmation emails, housekeeping assignments, and end-of-day reports. Let your staff focus on guests.",
    stat: "10h+",
    statLabel: "Saved weekly",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description:
      "Role-based access control, two-factor authentication, encrypted data, comprehensive audit logs, and full GDPR compliance built-in.",
    stat: "100%",
    statLabel: "Compliance",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-wide">
        <SectionHeading
          badge="Why Choose Us"
          title="Built by hoteliers, for hoteliers"
          subtitle="We understand the unique challenges of hospitality. That's why every feature is designed with real hotel operations in mind."
        />

        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={reason.title}
              className="group relative bg-gradient-to-br from-gray-50 to-white rounded-2xl border border-gray-100 p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              {/* Stat badge */}
              <div className="absolute top-6 right-6">
                <div className="text-right">
                  <div className="text-2xl font-bold text-brand-600">
                    {reason.stat}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    {reason.statLabel}
                  </div>
                </div>
              </div>

              <div className="w-14 h-14 bg-brand-50 text-brand-600 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors duration-300">
                <reason.icon className="w-7 h-7" />
              </div>

              <h3 className="text-xl font-bold text-navy-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

