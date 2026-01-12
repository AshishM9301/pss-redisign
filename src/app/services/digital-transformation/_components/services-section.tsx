import SectionHeader from "@/app/_components/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ServerIcon, Calculator, Mail, Settings, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import React from "react";
import { BsGearWideConnected } from "react-icons/bs";

type Props = {};

const ServicesSection = (props: Props) => {
  const services = [
    {
      id: 1,
      icon: <ServerIcon className="size-8 text-orange-500" />,
      title: "Hosted Infrastructure",
      description:
        "Enterprise-grade hosting eliminates upfront costs, licensing hassles, and IT maintenance—pay only 15-20% annual maintenance for indefinite software access.",
    },
    {
      id: 2,
      icon: <Calculator className="size-8 text-orange-500" />,
      title: "QuickBooks Hosting",
      description:
        "Streamlined financial management with anytime access, automatic backups, disaster recovery, and cost savings for smarter accounting.",
    },
    {
      id: 3,
      icon: <Mail className="size-8 text-orange-500" />,
      title: "Exchange Hosting",
      description:
        "Secure Microsoft Exchange email with spam protection, archiving, plus SharePoint for seamless team collaboration.",
    },
  ];

  const keyBenefits = [
    "Zero server management",
    "Instant scalability",
    "99.9% uptime guarantee",
    "Multi-device access",
    "Advanced security protocols",
    "24/7 expert support",
    "Easy migration process",
    "Cost-predictable pricing",
  ];

  return (
    <section className="container mx-auto px-6 py-20">
      <div className="flex flex-row items-center justify-center gap-10 rounded-lg bg-[#161616]">
        <div className="">
          {/* Services Grid */}
          <div className="grid grid-cols-1 gap-0 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <Card
                key={service.id}
                className={cn(
                  "rounded-none border-stone-800 bg-[#161616] transition-all hover:border-orange-500/50",
                  index === 0 && "rounded-tl-lg",
                  index === services.length - 1
                    ? "rounded-tr-lg"
                    : "rounded-r-none",
                )}
              >
                <CardHeader>
                  <div className="mb-4 flex w-fit items-center justify-center rounded-lg bg-orange-500/10 p-3">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-white">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-6 text-stone-300">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Key Benefits Section */}
          <div className="flex flex-col gap-4 rounded-b-lg border border-stone-800 bg-[#161616] p-8 hover:border-orange-500/50">
            <div className="mb-4 flex w-fit items-center justify-center rounded-lg bg-orange-500/10 p-3">
              <BsGearWideConnected className="size-8 text-orange-500" />
            </div>
            <SectionHeader
              title="Custom App Hosting"
              description="Tailored hosting for your unique apps with scalability and dedicated support."
              className="container mb-4 max-w-full text-left"
              textClassName="max-w-full text-left"
              titleClassName="text-left text-xl md:text-2xl"
            />
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {keyBenefits.map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 rounded-lg bg-stone-900/50 p-4 transition-all hover:bg-stone-900/80"
                >
                  <Check className="h-5 w-5 shrink-0 text-orange-500" />
                  <span className="text-sm font-medium text-stone-50">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
