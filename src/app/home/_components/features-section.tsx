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
