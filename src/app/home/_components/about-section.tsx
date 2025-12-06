import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import Link from "next/link";

const benefits = [
  "Reduce operational costs by up to 40%",
  "Increase productivity with automated workflows",
  "Scale effortlessly as your business grows",
  "24/7 customer support and dedicated account managers",
  "Regular updates and new feature releases",
  "Comprehensive training and onboarding",
];

export function AboutSection() {
  return (
    <section id="about" className="border-y bg-muted/30 py-20 md:py-32">
      <div className="container px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
              Why Choose PSS Tech?
            </h2>
            <p className="mb-6 text-lg text-muted-foreground">
              We&apos;re committed to delivering exceptional value to our
              customers. Our platform is designed to help you achieve your
              business goals faster and more efficiently.
            </p>
            <p className="mb-8 text-lg text-muted-foreground">
              With years of experience and a team of industry experts, we
              understand the challenges you face and provide solutions that
              actually work.
            </p>
            <Button size="lg" asChild>
              <Link href="/home#contact">Learn More</Link>
            </Button>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Key Benefits</CardTitle>
              <CardDescription>
                Discover what makes us different
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

