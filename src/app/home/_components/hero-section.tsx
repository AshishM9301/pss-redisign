import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative container mx-auto overflow-hidden px-6">
      <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center rounded-lg border border-white/10 bg-[#0a0a0a]">
        {/* Gradient Arc Background */}
        {/* <div className="absolute inset-0 overflow-hidden pointer-events-none"> */}
        {/* Main sweeping gradient arc - more vibrant and visible */}
        {/* <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: `
              radial-gradient(
                ellipse 180% 100% at 20% 15%,
                rgba(255, 20, 147, 0.7) 0%,
                rgba(255, 107, 53, 0.8) 30%,
                rgba(0, 78, 137, 0.7) 60%,
                transparent 80%
              )
            `,
          }}
        /> */}
        {/* Secondary gradient layer for depth */}
        {/* <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: `
              linear-gradient(
                135deg,
                rgba(255, 20, 147, 0.5) 0%,
                transparent 25%,
                transparent 45%,
                rgba(255, 107, 53, 0.6) 55%,
                rgba(0, 78, 137, 0.5) 75%,
                transparent 100%
              )
            `,
          }}
        /> */}
        {/* Additional overlay for smoother blend */}
        {/* <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            background: `
              radial-gradient(
                ellipse 140% 90% at 25% 12%,
                rgba(255, 20, 147, 0.4) 0%,
                rgba(255, 107, 53, 0.5) 35%,
                rgba(0, 78, 137, 0.4) 65%,
                transparent 85%
              )
            `,
          }}
        /> */}
        {/* </div> */}

        <div>
          <Image
            src="/images/hero-section.png"
            alt="Hero Section"
            fill
            objectFit="cover"
            className="rounded-lg"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 container px-4 py-20 lg:px-8">
          <div className="mx-auto max-w-4xl">
            {/* Main Heading */}
            <h1 className="mb-10 text-center text-5xl leading-18 font-normal text-white sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block">USA Security.</span>
              <span className="block">Global Velocity.</span>
              <span className="block text-white/40">40% Lower Costs.</span>
              <span className="block text-white/40">Outsource.</span>
            </h1>

            {/* Subheading */}
            <p className="mx-auto mb-8 max-w-4xl text-center text-lg leading-relaxed text-white sm:text-base md:text-lg">
              <span className="">
                Stop choosing between expensive local hires and risky offshore
                vendors.
              </span>
              <br />
              <span className="">
                Deploy the
                <span className="font-bold"> Hybrid-Shore</span>™ engine trusted
                by Fortune 500s to scale <br /> operations without sacrificing
                legal compliance.
              </span>
            </p>

            {/* CTA Button */}
            <div className="mb-4 flex justify-center">
              <Button
                size="sm"
                className="h-auto rounded-sm bg-[#DC2626] px-2.5 py-3 text-base text-white hover:bg-[#B91C1C]"
              >
                Calculate My Savings
              </Button>
            </div>

            {/* Disclaimer */}
            <div className="flex items-center justify-center gap-2 text-white/80">
              <Check className="size-5 shrink-0 text-white/80" />
              <span className="text-xs sm:text-sm">
                Strict NDA Protection. No Credit Card.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
