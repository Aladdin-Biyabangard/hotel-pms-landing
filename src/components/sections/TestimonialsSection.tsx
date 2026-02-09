import { SectionHeading } from "@/components/ui/SectionHeading";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "HotelPMS transformed our operations completely. We reduced check-in time by 60% and our front desk team finally has time to focus on guest experience.",
    author: "Sarah Mitchell",
    role: "General Manager",
    company: "The Grand Pacific Hotel",
    rating: 5,
    avatar: "SM",
  },
  {
    quote:
      "The rate management module alone paid for itself in the first month. We saw a 23% increase in RevPAR just by optimizing our pricing strategy.",
    author: "Marcus Rodriguez",
    role: "Revenue Director",
    company: "Oceanic Resort Chain",
    rating: 5,
    avatar: "MR",
  },
  {
    quote:
      "Managing 12 properties used to be a nightmare. Now I can see everything from one dashboard. The multi-property support is a game changer.",
    author: "Elena Kowalski",
    role: "VP of Operations",
    company: "Skyline Hospitality Group",
    rating: 5,
    avatar: "EK",
  },
  {
    quote:
      "Setup took less than an hour. The guided onboarding was so intuitive that our staff needed minimal training. Support team is phenomenal.",
    author: "James Chen",
    role: "Hotel Owner",
    company: "Bamboo Boutique Hotels",
    rating: 5,
    avatar: "JC",
  },
  {
    quote:
      "The housekeeping module has dramatically improved our room turnaround. Real-time status updates mean no more phone calls and sticky notes.",
    author: "Priya Sharma",
    role: "Housekeeping Director",
    company: "Royal Crown Hotels",
    rating: 5,
    avatar: "PS",
  },
  {
    quote:
      "End-of-day reporting used to take 2 hours. With HotelPMS cashiering module, it's done automatically. Our accounting team loves it.",
    author: "David Okafor",
    role: "Finance Manager",
    company: "Atlas Hospitality",
    rating: 5,
    avatar: "DO",
  },
];

export function TestimonialsSection() {
  return (
    <section className="section-padding bg-navy-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent-500/5 rounded-full blur-3xl" />
      </div>

      <div className="container-wide relative z-10">
        <SectionHeading
          badge="Testimonials"
          title="Loved by hoteliers worldwide"
          subtitle="See what hotel professionals are saying about their experience with HotelPMS."
          titleClassName="text-white"
        />

        <div className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.author}
              className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1"
            >
              <Quote className="w-8 h-8 text-brand-400 mb-4 opacity-50" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-amber-400 fill-amber-400"
                  />
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500 to-brand-600 flex items-center justify-center text-white text-sm font-bold">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {testimonial.author}
                  </div>
                  <div className="text-xs text-gray-400">
                    {testimonial.role} · {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

