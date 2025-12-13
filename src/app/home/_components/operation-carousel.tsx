"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type Props = {
  activeOperation: string;
  setCurrentActive: (active: string) => void;
  operations: {
    id: string;
    image: string;
    title: string;
    description: string;
    benefits?: string[];
    actionButtonText?: string;
    actionButtonHref?: string;
  }[];
};

export default function OperationCarousel({
  activeOperation,
  setCurrentActive,
  operations,
}: Props) {
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 2000, stopOnInteraction: true }),
  );

  const [carouselApi, setCarouselApi] = React.useState<CarouselApi | null>(
    null,
  );
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [totalItems, setTotalItems] = React.useState(0);
  const isInternalScrollRef = React.useRef(false);
  const isUserInteractionRef = React.useRef(false);

  // Ensure autoplay starts when carousel is ready
  React.useEffect(() => {
    if (!carouselApi) return;
    // Reset autoplay to ensure it starts
    autoplayPlugin.current.reset();
  }, [carouselApi]);

  React.useEffect(() => {
    if (!carouselApi) return;

    const updateCarouselState = () => {
      const selectedIndex = carouselApi.selectedScrollSnap();
      const selectedOperation = operations[selectedIndex];
      setCurrentIndex(selectedIndex);
      if (selectedOperation) {
        // Mark that this is an internal scroll (from carousel, not button click)
        isInternalScrollRef.current = true;
        setCurrentActive(selectedOperation.id);
        // Reset the flag after state update
        requestAnimationFrame(() => {
          isInternalScrollRef.current = false;
        });
      }
      setTotalItems(carouselApi.scrollSnapList().length);
    };

    updateCarouselState();

    carouselApi.on("select", updateCarouselState);

    return () => {
      carouselApi.off("select", updateCarouselState); // Clean up on unmount
    };
  }, [carouselApi, setCurrentActive, operations]);

  React.useEffect(() => {
    if (!carouselApi) return;
    // Don't scroll if the change came from the carousel itself (autoplay or user swipe)
    if (isInternalScrollRef.current) return;

    const targetIndex = operations.findIndex(
      (operation) => operation.id === activeOperation,
    );

    if (targetIndex >= 0 && targetIndex !== currentIndex) {
      // This is a button click, so stop autoplay temporarily
      isUserInteractionRef.current = true;
      autoplayPlugin.current.stop();
      scrollToIndex(targetIndex);
      // Resume autoplay after a delay
      setTimeout(() => {
        isUserInteractionRef.current = false;
        autoplayPlugin.current.reset();
      }, 3000);
    }
  }, [activeOperation, operations, carouselApi, currentIndex]);

  const scrollToIndex = (index: number) => {
    carouselApi?.scrollTo(index);
  };

  return (
    <Carousel
      plugins={[autoplayPlugin.current]}
      className="mx-auto w-full max-w-5xl"
      onMouseEnter={() => {
        if (!isUserInteractionRef.current) {
          autoplayPlugin.current.stop();
        }
      }}
      onMouseLeave={() => {
        if (!isUserInteractionRef.current) {
          autoplayPlugin.current.reset();
        }
      }}
      setApi={setCarouselApi}
    >
      <CarouselContent>
        {operations &&
          operations?.map((operation, index) => (
            <CarouselItem key={operation.id}>
              <Card className="flex flex-row rounded-none border border-stone-600 bg-transparent px-7 py-9">
                <div className="relative flex flex-2">
                  <Image
                    src={operation.image}
                    alt={operation.title}
                    width={400}
                    height={400}
                    className="w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-end gap-3">
                  <h3 className="text-2xl leading-8 font-semibold text-stone-50">
                    <span
                      dangerouslySetInnerHTML={{ __html: operation.title }}
                    />
                  </h3>
                  <p className="text-base leading-6 font-medium text-stone-50">
                    {operation.description}
                  </p>
                  {operation.benefits && (
                    <ul className="flex h-auto list-disc flex-col gap-3 text-base leading-6 font-medium text-stone-50">
                      {operation.benefits.map((benefit, benefitIndex) => (
                        <li
                          key={benefitIndex}
                          className="flex items-center gap-2"
                        >
                          <Check className="size-4 text-[#F63A22]" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  )}
                  {operation.actionButtonText && operation.actionButtonHref && (
                    <Button
                      variant="outline"
                      asChild
                      className="mt-4 flex justify-between rounded-none border-stone-500 bg-transparent px-2 text-stone-50"
                    >
                      <Link
                        href={operation.actionButtonHref}
                        className="px-0 text-base leading-6 font-medium text-stone-50"
                      >
                        {operation.actionButtonText}
                        <ArrowRight className="size-4" />
                      </Link>
                    </Button>
                  )}
                </div>
              </Card>
            </CarouselItem>
          ))}
      </CarouselContent>
    </Carousel>
  );
}
