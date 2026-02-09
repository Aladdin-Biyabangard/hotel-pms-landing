import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Cookie Policy for ${siteConfig.name}. Learn how we use cookies and similar technologies.`,
};

export default function CookiesPage() {
  return (
    <>
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 gradient-bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl" />
        </div>
        <div className="container-wide relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Cookie Policy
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
            <h2 className="text-2xl font-bold text-navy-900 mb-4">What Are Cookies</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Cookies are small text files stored on your device when you visit a website. They help
              us provide you with a better experience by remembering your preferences and understanding
              how you use our site.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Essential Cookies</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              These cookies are necessary for the website to function properly. They enable core
              features such as security, session management, and accessibility. You cannot disable
              these cookies.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Analytics Cookies</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We use analytics cookies to understand how visitors interact with our website. This
              helps us improve our site and services. These cookies collect anonymous information
              about page visits and user behavior.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Marketing Cookies</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Marketing cookies may be used to track visitors across websites. The intention is to
              display relevant advertisements. You may opt out of marketing cookies at any time
              through your browser settings.
            </p>

            <h2 className="text-2xl font-bold text-navy-900 mb-4">Managing Cookies</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              You can control and manage cookies through your browser settings. Please note that
              disabling certain cookies may affect the functionality of our website. For questions,
              contact us at{" "}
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


