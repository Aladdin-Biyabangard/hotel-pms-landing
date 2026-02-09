"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, ArrowRight, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "Perfect for small boutique hotels getting started.",
    monthlyPrice: 49,
    yearlyPrice: 39,
    features: [
      "Up to 30 rooms",
      "1 property",
      "Reservations management",
      "Front desk & check-in",
      "Basic reporting",
      "Guest management",
      "Email support",
      "Mobile responsive",
    ],
    popular: false,
    cta: "Start Free Trial",
    href: "/contact",
  },
  {
    name: "Business",
    description: "For growing hotels that need powerful tools.",
    monthlyPrice: 129,
    yearlyPrice: 99,
    features: [
      "Up to 150 rooms",
      "Up to 3 properties",
      "Everything in Starter",
      "Rate management",
      "Cashiering & billing",
      "Housekeeping module",
      "Advanced analytics (ADR, RevPAR)",
      "Priority support",
      "API access",
      "Custom roles & permissions",
    ],
    popular: true,
    cta: "Start Free Trial",
    href: "/contact",
  },
  {
    name: "Enterprise",
    description: "For hotel chains and large-scale operations.",
    monthlyPrice: null,
    yearlyPrice: null,
    features: [
      "Unlimited rooms",
      "Unlimited properties",
      "Everything in Business",
      "Multi-property dashboard",
      "Bulk rate management",
      "Rate plan comparison & analysis",
      "Custom integrations",
      "Dedicated account manager",
      "24/7 phone support",
      "SLA guarantee (99.9%)",
      "On-premise deployment option",
      "Custom training & onboarding",
    ],
    popular: false,
    cta: "Contact Sales",
    href: "/contact",
  },
];

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(true);

  return (
    <section id="pricing" className="section-padding gradient-bg-light">
      <div className="container-wide">
        <SectionHeading
          badge="Pricing"
          title="Simple, transparent pricing"
          subtitle="Choose the plan that fits your hotel. All plans include a 14-day free trial with no credit card required."
        />

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              !isYearly ? "text-navy-900" : "text-gray-400"
            )}
          >
            Monthly
          </span>
          <button
            onClick={() => setIsYearly(!isYearly)}
            className="relative w-14 h-7 rounded-full bg-brand-600 transition-colors"
            aria-label="Toggle billing period"
          >
            <div
              className={cn(
                "absolute top-1 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-300",
                isYearly ? "translate-x-8" : "translate-x-1"
              )}
            />
          </button>
          <span
            className={cn(
              "text-sm font-medium transition-colors",
              isYearly ? "text-navy-900" : "text-gray-400"
            )}
          >
            Yearly
            <span className="ml-1.5 text-xs font-semibold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
              Save 20%
            </span>
          </span>
        </div>

        {/* Pricing Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-3xl border p-8 transition-all duration-300",
                plan.popular
                  ? "bg-white border-brand-200 shadow-2xl shadow-brand-500/10 scale-105 z-10"
                  : "bg-white border-gray-200 hover:shadow-xl hover:border-gray-300"
              )}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="flex items-center gap-1.5 px-4 py-1.5 bg-brand-600 text-white text-xs font-bold rounded-full shadow-lg">
                    <Sparkles className="w-3.5 h-3.5" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-navy-900 mb-1">
                  {plan.name}
                </h3>
                <p className="text-sm text-gray-500">{plan.description}</p>
              </div>

              <div className="mb-8">
                {plan.monthlyPrice !== null ? (
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-navy-900">
                      ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-gray-500 text-sm">/month</span>
                  </div>
                ) : (
                  <div className="text-4xl font-bold text-navy-900">Custom</div>
                )}
                {plan.monthlyPrice !== null && isYearly && (
                  <p className="text-xs text-gray-400 mt-1">
                    Billed annually (${(plan.yearlyPrice! * 12).toLocaleString("en-US")}/year)
                  </p>
                )}
              </div>

              <Link href={plan.href}>
                <Button
                  variant={plan.popular ? "primary" : "outline"}
                  size="lg"
                  className="w-full mb-8"
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>

              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-gray-700"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-500 mt-0.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

