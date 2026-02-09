import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const perks = [
  "14-day free trial",
  "No credit card required",
  "Full feature access",
  "Free migration assistance",
];

export function CTASection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-narrow">
        <div className="relative rounded-3xl gradient-bg-primary p-12 md:p-16 lg:p-20 overflow-hidden text-center">
          {/* Background effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-400/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
          </div>

          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Ready to transform your hotel operations?
            </h2>
            <p className="text-lg text-blue-100/80 leading-relaxed mb-10">
              Join 500+ hotels already using HotelPMS to streamline their
              operations, increase revenue, and deliver exceptional guest
              experiences.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
              <Link href="/contact">
                <Button variant="white" size="xl">
                  Start Free Trial
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  variant="ghost"
                  size="xl"
                  className="text-white/90 hover:text-white hover:bg-white/10 border border-white/20"
                >
                  Schedule a Demo
                </Button>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {perks.map((perk) => (
                <div
                  key={perk}
                  className="flex items-center gap-2 text-sm text-blue-200/70"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  {perk}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

