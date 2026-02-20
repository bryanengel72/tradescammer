import { Users, FileText, Globe } from "lucide-react";

interface StatsBarProps {
  stats: {
    totalScammers: number;
    totalReports: number;
    countriesAffected: number;
  };
}

export default function StatsBar({ stats }: StatsBarProps) {
  const items = [
    {
      label: "Scammers Documented",
      value: stats.totalScammers,
      icon: Users,
    },
    {
      label: "Reports Filed",
      value: stats.totalReports,
      icon: FileText,
    },
    {
      label: "Countries Affected",
      value: stats.countriesAffected,
      icon: Globe,
    },
  ];

  return (
    <section className="border-b border-gray-200 bg-gray-50">
      <div className="container-narrow grid grid-cols-1 divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
        {items.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-center gap-4 px-6 py-8"
          >
            <stat.icon size={28} className="text-primary/40" />
            <div>
              <div className="text-3xl font-bold text-primary">
                {stat.value.toLocaleString()}
              </div>
              <div className="text-sm uppercase tracking-wider text-gray-500">
                {stat.label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
