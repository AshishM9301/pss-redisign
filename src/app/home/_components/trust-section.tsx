import Image from "next/image";
import React from "react";

export function TrustSection() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 text-center text-sm font-medium text-stone-50 sm:text-sm md:text-base">
            Trusted by Regulated Enterprises & Audited For Compliance
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-14">
            <Image
              src="/images/iso-27001.png"
              alt="Trust Section"
              width={120}
              height={120}
            />
            <Image
              src="/images/3m.svg"
              alt="Trust Section"
              width={48}
              height={48}
            />
            <Image
              src="/images/o.svg"
              alt="Trust Section"
              width={36}
              height={36}
            />
            <Image
              src="/images/carrot.svg"
              alt="Trust Section"
              width={36}
              height={36}
            />
            <Image
              src="/images/h.svg"
              alt="Trust Section"
              width={36}
              height={36}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
