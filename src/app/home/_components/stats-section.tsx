import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    value: "10K+",
    label: "Active Users",
    description: "Trusted by businesses worldwide",
  },
  {
    value: "99.9%",
    label: "Uptime",
    description: "Reliable infrastructure",
  },
  {
    value: "50+",
    label: "Countries",
    description: "Global presence",
  },
  {
    value: "24/7",
    label: "Support",
    description: "Always here to help",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container px-4">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="text-center">
              <CardContent className="pt-6">
                <div className="mb-2 text-4xl font-bold text-primary">
                  {stat.value}
                </div>
                <div className="mb-1 text-lg font-semibold">{stat.label}</div>
                <div className="text-sm text-muted-foreground">
                  {stat.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

