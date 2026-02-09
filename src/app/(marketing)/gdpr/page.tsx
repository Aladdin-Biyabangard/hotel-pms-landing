import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "GDPR Compliance",
  description: `GDPR Compliance information for ${siteConfig.name}. Learn about our data protection practices.`,
};

export default function GdprPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            GDPR Compliance
          </h1>
          <p className="text-blue-200/70 max-w-xl mx-auto">
            Our commitment to data protection under the General Data Protection Regulation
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
            <h2 className="text-2xl font-bold text-navy-900 mb-4">Our Commitment</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {siteConfig.name} is committed to protecting the privacy and personal data of all users
              in accordance with the EU General Data Protection Regulation (GDPR). We act as both a
              data controller and data processor depending on the context of data usage.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Lawful Basis for Processing</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We process personal data under the following lawful bases: contract performance (to
              deliver our PMS services), legitimate interest (to improve our platform), consent
              (for marketing communications), and legal obligation (for compliance and audit purposes).
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Your Rights Under GDPR</h2>
            <ul className="text-gray-600 mb-6 space-y-2 list-none pl-0">
              <li className="flex items-start gap-2"><span className="text-brand-600 font-bold">•</span> Right to access your personal data</li>
              <li className="flex items-start gap-2"><span className="text-brand-600 font-bold">•</span> Right to rectification of inaccurate data</li>
              <li className="flex items-start gap-2"><span className="text-brand-600 font-bold">•</span> Right to erasure (&quot;right to be forgotten&quot;)</li>
              <li className="flex items-start gap-2"><span className="text-brand-600 font-bold">•</span> Right to restrict processing</li>
              <li className="flex items-start gap-2"><span className="text-brand-600 font-bold">•</span> Right to data portability</li>
              <li className="flex items-start gap-2"><span className="text-brand-600 font-bold">•</span> Right to object to processing</li>
              <li className="flex items-start gap-2"><span className="text-brand-600 font-bold">•</span> Right to withdraw consent at any time</li>
            </ul>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Data Protection Measures</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We implement technical and organizational measures to protect personal data, including
              encryption at rest and in transit, role-based access controls, two-factor authentication,
              comprehensive audit logging, and regular security assessments.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Data Processing Agreements</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We maintain Data Processing Agreements (DPAs) with all sub-processors. Enterprise
              customers may request a copy of our DPA for review before signing.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Data Protection Officer</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              For any GDPR-related inquiries or to exercise your data protection rights, please
              contact our Data Protection Officer at{" "}
              <a href={`mailto:privacy@hotelpms.io`} className="text-brand-600 hover:underline">
                privacy@hotelpms.io
              </a>{" "}
              or visit our{" "}
              <Link href="/contact" className="text-brand-600 hover:underline">
                Contact page
              </Link>.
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


