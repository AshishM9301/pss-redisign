"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

const navItems = [
  "Products",
  "Services",
  "Workforce Management",
  "Portfolio",
  "Learning Centre",
  "Support Centre",
  "Contact Us",
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="container mx-auto w-full bg-[#0a0a0a] py-2">
      <div className="hidden items-center justify-end px-4 py-4 lg:flex lg:px-8">
        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item}
              href="#"
              className="text-sm font-medium whitespace-nowrap text-white transition-colors hover:text-white/80"
            >
              {item}
            </Link>
          ))}
        </nav>
      </div>

      <div className="px-1.5 pb-2 lg:px-3">
        <div className="flex items-center justify-between gap-4 rounded-sm bg-[#e2fdfd] px-1.5 py-2 lg:px-3">
          {/* Logo */}
          <Link href="/home" className="flex items-center space-x-2">
            <div className="flex items-center gap-2">
              {/* PSS Icon - Orange and Blue */}
              <Image
                src="/images/PSS_logo.png"
                alt="PSS Logo"
                width={100}
                height={100}
              />
            </div>
          </Link>

          {/* Right Side - Phone & CTA */}
          <div className="flex items-center gap-4">
            {/* Phone Number */}
            <div className="hidden items-center gap-2 text-[#0a0a0a] md:flex">
              <Phone className="size-4" />
              <span className="text-sm font-bold">+1 (408)-556-9522</span>
            </div>

            {/* CTA Button */}
            <Button className="hidden h-auto rounded-sm bg-[#DC2626] px-6 py-2 font-medium text-white hover:bg-[#B91C1C] md:inline-flex">
              Stop Overpaying. Start Audit.
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="text-[#a0a0a0] hover:bg-white/10 lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="size-5" />
              ) : (
                <Menu className="size-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-[#1a1a1a] bg-[#0a0a0a] lg:hidden">
          <div className="space-y-1 px-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item}
                href="#"
                className="block rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </Link>
            ))}
            <div className="border-t border-[#1a1a1a] pt-4">
              <div className="mb-4 flex items-center justify-center gap-2 px-3 text-white">
                <Phone className="size-4" />
                <span className="text-sm font-medium">+1 (408)-556-9522</span>
              </div>
              <Button
                size="lg"
                className="w-full bg-[#DC2626] font-medium text-white hover:bg-[#B91C1C]"
              >
                Stop Overpaying. Start Audit.
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
