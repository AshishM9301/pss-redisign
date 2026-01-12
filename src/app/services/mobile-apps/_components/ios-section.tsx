import SectionHeader from "@/app/_components/section-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";
import React from "react";
import { IoLogoAndroid } from "react-icons/io";

type Props = {};

const IosSection = (props: Props) => {
  const offers = [
    {
      id: 1,
      image: "/images/native-app-development.jpg",
      title: "Native App Development",
      description:
        "High-performance apps built for iOS (Swift) and Android (Kotlin), maximizing speed and native device features.",
      points: [
        "Lightning-fast performance",
        "Full hardware access",
        "Seamless native UI/UX",
        "App store optimization",
        "Platform update support",
      ],
    },
    {
      id: 2,
      image: "/images/cross-platform-mobile-solutions.jpg",
      title: "Cross Platform Mobile Solutions",
      description:
        "Single codebase with Flutter/React Native for iOS, Android, web—cutting costs 40-60%.",
      points: [
        "One code, all platforms",
        "Cost-effective builds",
        "Consistent experience",
        "Fast deployment",
        "Simple maintenance",
      ],
    },
    {
      id: 3,
      image: "/images/mobile-app-monetization-best-user-experience.jpg",
      title: "Mobile App Monetization & UX",
      description:
        "Revenue strategies (subscriptions, ads) combined with intuitive UX design boosting retention 30%+.",
      points: [
        "Subscription models",
        "In-app purchases",
        "Smart ad integration",
        "Personalized journeys",
        "Retention optimization",
      ],
    },
  ];

  return (
    <section className="container mx-auto mb-10 bg-[#161616] px-20 pt-20">
      <div className="flex flex-row items-center justify-center gap-10">
        <div className="relative flex-1">
          <Image
            src="/images/iphone.jpg"
            alt="iOS App Development"
            width={500}
            height={500}
            className="rounded-lg"
          />
          {/* Top edge */}
          <div className="pointer-events-none absolute top-0 right-0 left-0 h-24 rounded-t-lg bg-gradient-to-b from-[#161616] to-transparent" />
          {/* Bottom edge */}
          <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-2 rounded-b-lg bg-gradient-to-t from-[#161616] to-transparent" />
          {/* Left edge */}
          <div className="pointer-events-none absolute top-0 bottom-0 left-0 w-24 rounded-l-lg bg-gradient-to-r from-[#161616] to-transparent" />
          {/* Right edge */}
          <div className="pointer-events-none absolute top-0 right-0 bottom-0 w-24 rounded-r-lg bg-gradient-to-l from-[#161616] to-transparent" />
        </div>
        <div className="flex-2">
          <SectionHeader
            title="iOS App Development"
            description="We specialize in cutting-edge iOS app development, backed by tech-savvy developers and designers crafting stunning, innovative apps. Our expert team delivers clean, creative designs and results-driven solutions that exceed expectations. As a top iOS development company, contact us today to elevate your business."
            titleClassName="text-left pt-6"
            textClassName="text-justify"
          />
        </div>
      </div>
      <div className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
        {offers.map((offer) => (
          <Card key={offer.id} className="gap-2 border-[#2a2a2a] bg-[#1f1f1f]">
            <CardHeader className="mb-0">
              <CardTitle className="text-white">{offer.title}</CardTitle>
            </CardHeader>
            <CardContent className="mt-0 space-y-4">
              <p className="text-sm text-blue-200">{offer.description}</p>
              {offer.points && (
                <ul className="space-y-2">
                  {offer.points.map((point, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-2 text-sm text-gray-300"
                    >
                      <CheckCircle2 className="size-4 text-orange-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="flex flex-row items-center justify-center gap-10">
        <div className="flex-2 pt-12">
          <SectionHeader
            title="Android App Development"
            description="At PSS, we craft cutting-edge Android apps with innovative ideas and versatile solutions. Our expert team, armed with the latest tools, transforms your vision into high-performance reality—delivering exactly what you expect."
            titleClassName="text-right pb-6"
            textClassName="text-justify"
          />
        </div>
        <div className="relative flex h-[700px] flex-1 items-center justify-center overflow-hidden">
          <IoLogoAndroid className="size-96 text-[#3DDC84]" />
        </div>
      </div>
    </section>
  );
};

export default IosSection;
