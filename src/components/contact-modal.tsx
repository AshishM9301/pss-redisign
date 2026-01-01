"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "./ui/dialog";
import React from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Card } from "./ui/card";
import { Calendar, Facebook, Linkedin, Twitter, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Separator } from "./ui/separator";

type Props = {
  open?: boolean;
  onOpenChange: (open: boolean) => void;
};

const ContactModal = (props: Props) => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    // TODO: Implement form submission
    setTimeout(() => {
      setIsSubmitting(false);
    }, 1000);
  };

  const socialLinks = [
    {
      icon: Facebook,
      label: "Facebook",
      href: "#",
    },
    {
      icon: Twitter,
      label: "Twitter",
      href: "#",
    },
    {
      icon: Linkedin,
      label: "Linkedin",
      href: "#",
    },
    {
      icon: Calendar,
      label: "Book a Meeting",
      href: "#",
    },
  ];

  return (
    <Dialog open={props.open} onOpenChange={props.onOpenChange}>
      <DialogContent
        className="h-full w-full border-none bg-transparent p-0 md:h-auto md:max-w-none"
        overlayClassName="backdrop-blur-sm"
        showCloseButton={false}
      >
        {/* Close Button - Outside Card, Inside DialogContent */}
        <DialogClose
          className={cn(
            "focus:ring-ring fixed -top-[450px] right-4 z-[1000] cursor-pointer border border-white/50 bg-[#0f0f0f] p-4 opacity-70 transition-opacity hover:bg-red-700 hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none",
          )}
        >
          <X className="size-10 text-white" />
          <span className="sr-only">Close</span>
        </DialogClose>

        {/* Content Card - Centered */}
        <div className="border-border/20 fixed top-1/2 left-1/2 z-50 w-full max-w-[80vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border bg-[#0f0f0f] md:h-[90vh]">
          <div className="grid h-full gap-0 md:grid-cols-2">
            {/* Left Column - Social Links */}
            <div className="space-y-4 bg-[#1a1a1a] p-12">
              <div className="grid h-full grid-cols-2 gap-8">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      className="group"
                      onClick={(e) => {
                        e.preventDefault();
                        // TODO: Handle navigation
                      }}
                    >
                      <Card className="flex h-full min-h-[120px] cursor-pointer flex-col justify-between border-[#3a3a3a] bg-[#2a2a2a] p-6 transition-colors hover:bg-[#3a3a3a]">
                        <div className="flex items-start">
                          <div className="rounded-full bg-[#3a3a3a] p-4">
                            <Icon className="size-12 text-white/70" />
                          </div>
                        </div>
                        <div className="mt-auto text-xl font-medium text-white">
                          → {link.label}
                        </div>
                      </Card>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Column - Contact Form */}
            <div className="space-y-6 p-8">
              <DialogTitle className="text-center text-5xl font-bold text-white">
                Get in touch with us
              </DialogTitle>
              <Separator className="mx-auto my-5 mb-10 max-w-10 border-2" />

              <form onSubmit={handleSubmit} className="space-y-6 rounded-lg">
                {/* Name and Email Row */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xl text-white">
                      Name*
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      className="border-[#3a3a3a] bg-transparent text-white placeholder:text-gray-500 focus:border-[#555] md:h-14 md:text-xl"
                      placeholder=""
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xl text-white">
                      Email*
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="border-[#3a3a3a] bg-transparent text-white placeholder:text-gray-500 focus:border-[#555] md:h-14 md:text-xl"
                      placeholder=""
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-xl text-white">
                    Phone
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="border-[#3a3a3a] bg-transparent text-white placeholder:text-gray-500 focus:border-[#555] md:h-14 md:text-xl"
                    placeholder=""
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-xl text-white">
                    Your Message*
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    className="resize-none border-[#3a3a3a] bg-transparent text-white placeholder:text-gray-500 focus:border-[#555] md:h-48 md:text-xl"
                    placeholder=""
                  />
                </div>

                {/* reCAPTCHA Placeholder */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-2 rounded border border-[#3a3a3a] bg-[#2a2a2a] px-4 py-2">
                    <input
                      type="checkbox"
                      id="recaptcha"
                      className="size-4 rounded border-[#3a3a3a] bg-transparent"
                    />
                    <Label
                      htmlFor="recaptcha"
                      className="cursor-pointer text-sm text-white"
                    >
                      I'm not a robot
                    </Label>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <span>Privacy</span>
                    <span>-</span>
                    <span>Terms</span>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="h-20 w-full rounded-md text-2xl font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                  style={{
                    background: "linear-gradient(to right, #3b82f6, #2563eb)",
                  }}
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ContactModal;
