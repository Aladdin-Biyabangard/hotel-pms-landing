const stats = [
  { value: "500+", label: "Hotels Worldwide" },
  { value: "30+", label: "Countries" },
  { value: "2M+", label: "Reservations Processed" },
  { value: "99.9%", label: "Uptime Guarantee" },
];

export function StatsSection() {
  return (
    <section className="py-16 bg-navy-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/50 via-transparent to-navy-950/50" />
      </div>

      <div className="container-wide relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

