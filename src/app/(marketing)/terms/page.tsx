import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${siteConfig.name}. Read our terms and conditions.`,
};

export default function TermsPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-blue-200/70 max-w-xl mx-auto">
            Last updated: February 2026
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white" />
          </svg>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-narrow">
          <div className="prose prose-gray max-w-none">
            <h2 className="text-2xl font-bold text-navy-900 mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              By accessing or using {siteConfig.name}, you agree to be bound by these Terms of Service.
              If you do not agree to these terms, you may not access or use our services.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">2. Description of Service</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {siteConfig.name} is a cloud-based Property Management System (PMS) that provides hotel
              management tools including reservation management, front desk operations, billing,
              housekeeping, rate management, and analytics.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">3. User Accounts</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              You are responsible for maintaining the confidentiality of your account credentials
              and for all activities under your account. You must notify us immediately of any
              unauthorized use of your account.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">4. Subscription & Billing</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Paid plans are billed monthly or annually as selected. You may cancel your subscription
              at any time. Refunds are handled according to our refund policy. Free trial periods do
              not require a credit card.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">5. Data Ownership</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              You retain all rights to the data you input into {siteConfig.name}. We do not claim
              ownership of your hotel data, guest records, or financial information. You may export
              your data at any time.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">6. Service Level Agreement</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We commit to 99.9% uptime for our Enterprise plan. Scheduled maintenance windows will
              be communicated in advance. Compensation for downtime exceeding SLA is available for
              Enterprise customers.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              To the maximum extent permitted by law, {siteConfig.name} shall not be liable for any
              indirect, incidental, or consequential damages arising from your use of our services.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">8. Contact</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              For questions about these Terms of Service, contact us at{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-brand-600 hover:underline">
                {siteConfig.contact.email}
              </a>.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-gray-200">
            <Link href="/">
              <Button variant="outline" size="md">
                <ArrowLeft className="w-4 h-4" />
                Back to Homepage
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}


