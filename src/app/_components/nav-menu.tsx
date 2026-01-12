"use client";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useIsMobile } from "@/hooks/use-mobile";

type Props = {
  contactModalOpen: boolean;
  setContactModalOpen: (open: boolean) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
};

const navItems = [
  { name: "Products", href: "/products", id: "products" },
  {
    name: "Services",
    href: "#",
    id: "services",
    menus: [
      { name: "Consulting Services", href: "/services/consulting" },
      {
        name: "Modern Data Engineering",
        href: "/services/modern-data-engineering",
      },
      {
        name: "Data Governance & Quality",
        href: "/services/data-governance-and-quality",
      },
      {
        name: "Cloud Data Modernization",
        href: "/services/cloud-data-modernization",
      },
      {
        name: "Managed Services & Support",
        href: "/services/managed-services-and-support",
      },
      { name: "Software Development", href: "/services/software-development" },
      { name: "Mobile Apps Development", href: "/services/mobile-apps" },
      // { name: "Web Designing", href: "/services/web-designing" },
      {
        name: "Digital Transformation",
        href: "/services/digital-transformation",
      },
      // { name: "Cloud Services", href: "/services/cloud-services" },
      // { name: "Search Engine Optimization", href: "/services/seo" },
    ],
  },
  {
    name: "Workforce Management",
    href: "/workforce-management",
    id: "workforce-management",
  },
  { name: "Portfolio", href: "/portfolio", id: "portfolio" },
  { name: "Learning Centre", href: "/learning-centre", id: "learning-centre" },
  { name: "Support Centre", href: "/support-centre", id: "support-centre" },
  {
    name: "Contact Us",
    href: "/contact-us",
    id: "contact-us",
    onClick: (fn: () => void) => fn(),
  },
];

const NavMenu = ({
  contactModalOpen: _contactModalOpen,
  setContactModalOpen,
  mobileMenuOpen,
  setMobileMenuOpen,
}: Props) => {
  const isMobile = useIsMobile();

  return (
    <NavigationMenu
      viewport={isMobile}
      className="max-w-full flex-col items-end"
    >
      <div className="hidden items-center justify-end px-4 py-4 lg:flex lg:px-8">
        {/* Desktop Navigation */}
        <NavigationMenuList className="flex-wrap">
          {navItems.map((item) => (
            <NavigationMenuItem key={item.id}>
              {item.menus ? (
                <>
                  <NavigationMenuTrigger className="bg-foreground hover:bg-accent/20 focus:bg-accent/20 text-sm font-medium whitespace-nowrap text-white transition-colors hover:text-white focus:text-white">
                    {item.name}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent className="z-[1000]">
                    <ul className="grid w-[400px] grid-cols-2 gap-2 p-2">
                      {item?.menus?.map((menu) => (
                        <ListItem
                          key={menu.href}
                          href={menu.href}
                          title={menu.name}
                        />
                      ))}
                    </ul>
                  </NavigationMenuContent>
                </>
              ) : (
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle()}
                >
                  <Link
                    href={item.onClick ? "#" : item.href}
                    className="bg-foreground hover:bg-accent/20 focus:bg-accent/20 text-sm font-medium whitespace-nowrap text-white transition-colors hover:text-white focus:text-white"
                    onClick={() => {
                      if (item.onClick) {
                        item.onClick(() => setContactModalOpen(true));
                      }
                    }}
                  >
                    {item.name}
                  </Link>
                </NavigationMenuLink>
              )}
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </div>

      <div className="w-full flex-1 px-1.5 pb-2 lg:px-3">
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
                key={item.id}
                href={item.onClick ? "#" : item.href}
                className="block rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
                onClick={() => {
                  if (item.onClick) {
                    item.onClick(() => setContactModalOpen(true));
                  }
                }}
              >
                {item.name}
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
    </NavigationMenu>
  );
};

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}

export default NavMenu;
