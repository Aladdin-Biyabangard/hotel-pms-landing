import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, use, and protect your data.`,
};

export default function PrivacyPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Privacy Policy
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
            <h2 className="text-2xl font-bold text-navy-900 mb-4">1. Information We Collect</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We collect information you provide directly to us, such as when you create an account,
              request a demo, contact us, or use our services. This includes your name, email address,
              phone number, company name, and hotel details.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">2. How We Use Your Information</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We use the information we collect to provide, maintain, and improve our services,
              process transactions, send technical notices and support messages, and respond to your
              requests and inquiries.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">3. Data Security</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We implement industry-standard security measures including encryption, role-based access
              controls, two-factor authentication, and regular security audits to protect your data.
              All data is transmitted over encrypted connections (TLS/SSL).
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">4. Data Retention</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We retain your personal data only for as long as necessary to fulfill the purposes for
              which it was collected, including to satisfy any legal, accounting, or reporting requirements.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">5. Your Rights</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              You have the right to access, correct, or delete your personal data. You may also object
              to processing, request data portability, or withdraw consent at any time. Contact us at{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-brand-600 hover:underline">
                {siteConfig.contact.email}
              </a>{" "}
              to exercise these rights.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">6. Contact Us</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              If you have any questions about this Privacy Policy, please contact us at{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="text-brand-600 hover:underline">
                {siteConfig.contact.email}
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


