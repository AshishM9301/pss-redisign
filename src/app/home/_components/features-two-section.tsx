import React from "react";
import SectionHeader from "../../_components/section-header";
import Image from "next/image";
import { BadgeCheck, BadgeCheckIcon, Shield } from "lucide-react";

const FeaturesTwoSection = () => {
  return (
    <section id="features-two" className="px-1 md:px-3">
      <div className="container mx-auto rounded-lg bg-[#161616] px-1 pb-6 md:px-4">
        <SectionHeader
          className="mb-4 max-w-xl pt-10 md:mb-16 md:pt-16"
          title={
            <>
              The Best of Both Worlds.
              <br />
              <span className="text-[#E33822]">Delivered.</span>
            </>
          }
          description=""
        />

        {/* Bento Grid */}
        <div className="flex flex-col gap-4 sm:mt-16 md:mt-10 lg:flex-row">
          {/* Left Side Container */}
          <div className="flex flex-col gap-4 lg:w-2/3">
            {/* Top Row - California Accountability with Lock */}
            <div className="relative min-h-[512px]">
              <div className="absolute inset-px rounded-xl bg-[#0C0C0C]" />
              <div className="relative flex h-full flex-col justify-end overflow-hidden">
                {/* Pattern Background */}
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "radial-gradient( rgba(246,58,34,0.30) 0%, rgba(246,58,34,0.00) 100%)",
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-[calc(var(--radius-lg)+1px)] opacity-5 lg:rounded-l-[calc(2rem+1px)]"
                    style={{
                      backgroundSize: "24px 24px",
                      backgroundImage: `url(/images/star.png)`,
                    }}
                  />
                </div>

                <div className="relative z-10 flex flex-col-reverse justify-between gap-6 p-4 sm:p-6 md:flex-row">
                  {/* Text Content */}
                  <div className="flex max-w-md flex-col justify-center gap-5 self-end rounded-lg bg-[#0C0C0C]/80 p-5">
                    <div className="flex flex-col gap-2">
                      <h3 className="text-xl leading-8 font-medium text-stone-50 md:text-2xl">
                        California Accountability
                      </h3>
                      <p className="max-w-lg text-base leading-6 font-medium text-stone-50 md:text-lg">
                        We are headquartered in Cupertino, not the cloud. We
                        sign the contracts. We hold the liability. We manage the
                        headaches in your time zone.
                      </p>
                    </div>
                    <ul className="flex flex-col gap-6">
                      <li className="flex items-center gap-3 text-base leading-5 text-stone-50 md:text-base">
                        <BadgeCheck
                          fill="#E33822"
                          className="text-background size-6 shrink-0"
                        />
                        <span>US-Based Account Managers</span>
                      </li>
                      <li className="flex items-center gap-3 text-base leading-5 text-stone-50 md:text-base">
                        <BadgeCheckIcon
                          fill="#E33822"
                          className="text-background size-6 shrink-0"
                        />
                        <span>Legal Jurisdiction in CA</span>
                      </li>
                    </ul>
                  </div>

                  {/* Lock Image Placeholder */}
                  <div className="relative z-[100] flex items-center justify-center">
                    <Image
                      src="/images/lock.png"
                      alt="Lock"
                      width={326}
                      height={326}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Row - Two Cards Side by Side */}
            <div className="flex flex-col gap-4 lg:flex-row">
              {/* Fort Knox Security */}
              <div className="relative flex-1">
                <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-[#0c0c0c]">
                  <div className="p-8 sm:p-10">
                    <div className="mb-4 flex items-center justify-start">
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[#E33822]/10">
                        <Shield className="h-8 w-8 text-[#E33822]" />
                      </div>
                    </div>
                    <h3 className="mb-3 text-xl font-medium tracking-tight text-white md:text-2xl">
                      Fort Knox Security
                    </h3>
                    <p className="max-w-lg text-sm leading-6 text-stone-200 md:text-base">
                      ISO 27001 & SOC 2 certified. Your data and IP never leave
                      our secure VDI digital vaults.
                    </p>
                  </div>
                </div>
              </div>

              {/* Zero HR Drama */}
              <div className="relative flex-1">
                <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-[#0c0c0c]">
                  <div className="p-8 sm:p-10">
                    <div className="mb-4 flex items-center justify-start">
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[#FF6B35]/10">
                        <span className="text-4xl font-bold text-[#FF6B35]">
                          0
                        </span>
                      </div>
                    </div>
                    <h3 className="mb-3 text-xl font-medium tracking-tight text-white md:text-2xl">
                      Zero HR Drama
                    </h3>
                    <p className="max-w-lg text-sm leading-6 text-stone-200 md:text-base">
                      No payroll taxes. No benefits. No severance risks. We
                      handle the lifecycle; you just get output.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Combined Card (Earth Globe + Execution While You Sleep) */}
          <div
            className="relative rounded-xl bg-[#0C0C0C] lg:w-1/3"
            style={{
              backgroundImage:
                "linear-gradient( 228deg,rgba(227, 56, 34, 0.3) 0%,  rgba(227, 56, 34, 0) 48%)",
            }}
          >
            <div className="relative flex h-full min-h-[512px] flex-col overflow-hidden">
              {/* Earth Globe Section - Top */}
              <div className="relative flex flex-1 items-center justify-center">
                <div className="flex h-full w-full items-center justify-end">
                  <Image
                    src="/images/globe.png"
                    alt="Earth Globe"
                    width={326}
                    height={326}
                  />
                </div>
              </div>

              {/* Execution While You Sleep Section - Bottom */}
              <div className="p-6">
                <h3 className="mb-3 text-xl font-medium tracking-tight text-white md:text-2xl">
                  Execution While You Sleep
                </h3>
                <p className="max-w-lg text-sm leading-6 text-stone-200 md:text-base">
                  Our 150+ certified experts in Hyderabad work while you rest.
                  Submit a request at 5 PM; wake up to completed code and
                  processed claims.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesTwoSection;
