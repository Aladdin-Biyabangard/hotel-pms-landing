import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center gradient-bg-primary relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 text-center px-4 py-20">
        <div className="w-16 h-16 rounded-2xl overflow-hidden mx-auto mb-8 border border-white/20">
          <Image
            src="/logo.svg"
            alt="HotelPMS"
            width={64}
            height={64}
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="text-8xl md:text-9xl font-bold text-white/20 mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
          Page not found
        </h2>
        <p className="text-blue-200/70 max-w-md mx-auto mb-10 text-lg">
          Sorry, the page you&apos;re looking for doesn&apos;t exist or has been
          moved.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <Button variant="white" size="lg">
              <ArrowLeft className="w-4 h-4" />
              Back to Homepage
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="ghost"
              size="lg"
              className="text-white/90 hover:text-white hover:bg-white/10 border border-white/20"
            >
              Contact Support
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}


