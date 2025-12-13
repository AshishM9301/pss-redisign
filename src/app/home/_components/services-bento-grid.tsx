import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";
import { Database, ArrowRightLeft, Zap, Cloud, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

type ServiceFeature = {
  image: string;
  title: string;
  description: string;
  features: string[];
};

const services: ServiceFeature[] = [
  {
    image: "/images/window.svg",
    title: "Core Data & Analytics",
    description:
      "Build robust Data Products, Enterprise Data Warehouses (EDW), and Data Lakes that drive smarter decision-making.",
    features: [
      "Insight Generation",
      "Effective Governance",
      "Tableau, Power BI, R/Python",
    ],
  },
  {
    image: "/images/profile.svg",
    title: "Data Modernization & Migration",
    description:
      "Accelerate digital transformation. We assess existing infrastructure to ensure a smooth transition from legacy on-premise systems to the cloud.",
    features: [
      "Rescue Stalled Projects",
      "Seamless Code Conversion",
      "Minimized Downtime",
    ],
  },
  {
    image: "/images/electric-2.svg",
    title: "AI, Machine Learning & Data Science",
    description:
      "Stay ahead of the curve. Whether you need intelligent chatbots or AI-driven data lakehouses, we deliver tailored automation.",
    features: [
      "Intelligent Automation",
      "ML Ops Deployment",
      "Custom AI Solutions",
    ],
  },
  {
    image: "/images/cloud.svg",
    title: "Cloud Architecture & Security",
    description:
      "Unlock the full potential of the cloud. We build solid foundations focused on security, identity management, and automation.",
    features: [
      "Proactive Performance",
      "Real-Time Monitoring",
      "Scalable Architecture",
    ],
  },
  {
    image: "/images/clock.svg",
    title: "24/7 Managed Services",
    description:
      "Free your internal team from operational complexities. We handle the noise so you can focus on strategic growth.",
    features: [
      "Application Maintenance",
      "Post-Migration Support",
      "Incident Response",
    ],
  },
];

export function ServicesBentoGrid() {
  return (
    <div className="">
      {/* Top Row - 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3">
        {services.slice(0, 3).map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>

      {/* Bottom Row - 2 Cards (centered) */}
      <div className="grid grid-cols-1 md:grid-cols-2">
        {services.slice(3).map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>
    </div>
  );
}

function ServiceCard({
  service,
  className,
}: {
  service: ServiceFeature;
  className?: string;
}) {
  return (
    <Card
      className={cn(
        "rounded-none border-stone-600 bg-transparent px-7 py-9 transition-all hover:border-stone-500 hover:shadow-lg",
        className,
      )}
    >
      <CardHeader className="gap-5 pb-4">
        <div className="mb-4 flex shrink-0 items-center justify-start">
          <Image
            src={service.image}
            alt={service.title}
            width={96}
            height={96}
            className="h-24 w-24"
          />
        </div>
        <CardTitle className="mb-3 text-2xl leading-8 font-medium text-stone-50">
          {service.title}
        </CardTitle>
        <CardDescription className="max-w-xs text-base leading-6 font-medium text-stone-50">
          {service.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-0">
        <ul className="flex flex-col gap-3">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-3 text-sm leading-5 font-medium text-stone-50"
            >
              <Check className="h-5 w-5 shrink-0 text-[#DC2626]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
