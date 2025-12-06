import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Zap, Shield, Globe, BarChart3, Users, Lock } from "lucide-react";
import SectionHeader from "./section-header";
import Image from "next/image";
import { ServicesBentoGrid } from "@/app/home/_components/services-bento-grid";

const features = [
  {
    icon: "/images/window.svg",
    title: "Lightning Fast",
    description:
      "Experience blazing-fast performance with our optimized infrastructure and cutting-edge technology stack.",
  },
  {
    icon: "/images/profile.svg",
    title: "Secure & Reliable",
    description:
      "Enterprise-grade security with 99.9% uptime guarantee. Your data is protected with industry-leading encryption.",
  },
  {
    icon: "/images/electric-2.svg",
    title: "Global Scale",
    description:
      "Deploy anywhere in the world with our distributed infrastructure. Scale seamlessly as you grow.",
  },
  {
    icon: "/images/cloud.svg",
    title: "Analytics & Insights",
    description:
      "Make data-driven decisions with comprehensive analytics and real-time insights into your operations.",
  },
];

export function FeaturesSection() {
  return (
    <section id="problem" className="pb-20 md:pb-32">
      <div className="container mx-auto px-4">
        <SectionHeader
          title="Enterprise-Grade Capabilities."
          description="From reviving stalled cloud migrations to deploying ML Ops—we manage the full data lifecycle."
        />

        <ServicesBentoGrid />
      </div>
    </section>
  );
}
