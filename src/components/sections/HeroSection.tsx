"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import {
  ArrowRight,
  Play,
  CheckCircle2,
  BarChart3,
  Users,
  CalendarCheck,
  Shield,
  X,
} from "lucide-react";

const DEMO_VIDEO_URL =
  "https://firebasestorage.googleapis.com/v0/b/ingress-group.appspot.com/o/49d69ff0-d59f-4821-bb98-4ab2fe09a11a.mp4?alt=media";

const highlights = [
  "No credit card required",
  "14-day free trial",
  "Cancel anytime",
];

const floatingStats = [
  {
    icon: BarChart3,
    value: "99.9%",
    label: "Uptime",
    color: "from-brand-500 to-brand-600",
  },
  {
    icon: Users,
    value: "500+",
    label: "Hotels",
    color: "from-accent-500 to-accent-600",
  },
  {
    icon: CalendarCheck,
    value: "2M+",
    label: "Bookings",
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: Shield,
    value: "100%",
    label: "Secure",
    color: "from-amber-500 to-amber-600",
  },
];

export function HeroSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const openVideo = useCallback(() => setIsVideoOpen(true), []);
  const closeVideo = useCallback(() => {
    setIsVideoOpen(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    if (isVideoOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isVideoOpen, closeVideo]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-hero-gradient" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow animate-delay-200" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-400/5 rounded-full blur-3xl" />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container-wide relative z-10 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white/90 text-sm font-medium mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Trusted by 500+ hotels worldwide
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight mb-6 animate-fade-in-up">
            The Modern Way to
            <span className="block mt-2 bg-gradient-to-r from-brand-300 via-blue-300 to-accent-300 bg-clip-text text-transparent">
              Manage Your Hotel
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-blue-100/80 leading-relaxed max-w-2xl mx-auto mb-10 animate-fade-in-up animate-delay-200">
            Streamline reservations, front desk, billing, housekeeping, and
            revenue management — all from one powerful cloud-based platform
            built for the hospitality industry.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8 animate-fade-in-up animate-delay-300">
            <Link href="/contact">
              <Button variant="white" size="xl">
                Start Free Trial
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="xl"
              className="text-white/90 hover:text-white hover:bg-white/10 border border-white/20"
              onClick={openVideo}
            >
              <Play className="w-5 h-5" />
              Watch Demo
            </Button>
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 animate-fade-in animate-delay-500">
            {highlights.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-blue-200/70"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Floating Stats Cards */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto animate-fade-in-up animate-delay-600">
          {floatingStats.map((stat, index) => (
            <div
              key={stat.label}
              className="group relative bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-5 text-center hover:bg-white/15 transition-all duration-300 hover:-translate-y-1"
            >
              <div
                className={`w-10 h-10 mx-auto mb-3 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}
              >
                <stat.icon className="w-5 h-5 text-white" />
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-blue-200/60 mt-1 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-auto"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Video Modal Overlay */}
      {isVideoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-sm"
          onClick={closeVideo}
        >
          {/* Close button */}
          <button
            onClick={closeVideo}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            aria-label="Close video"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Video container */}
          <div
            className="relative w-full max-w-5xl mx-4 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <video
              ref={videoRef}
              src={DEMO_VIDEO_URL}
              controls
              autoPlay
              playsInline
              preload="auto"
              className="w-full h-auto max-h-[80vh] rounded-2xl bg-black"
            />
          </div>
        </div>
      )}
    </section>
  );
}

