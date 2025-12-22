import { Separator } from "@/components/ui/separator";
import { Facebook, Github, Linkedin, Mail, Twitter } from "lucide-react";
import Link from "next/link";

const footerLinks = {
  product: [
    { name: "Features", href: "/home#features" },
    { name: "Pricing", href: "#" },
    { name: "Documentation", href: "#" },
    { name: "Changelog", href: "#" },
  ],
  company: [
    { name: "About", href: "/home#about" },
    { name: "Blog", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Contact", href: "/home#contact" },
  ],
  legal: [
    { name: "Privacy", href: "#" },
    { name: "Terms", href: "#" },
    { name: "Security", href: "#" },
    { name: "Cookie Policy", href: "#" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "Twitter", icon: Twitter, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "GitHub", icon: Github, href: "#" },
  { name: "Email", icon: Mail, href: "mailto:contact@psstech.com" },
];

export function Footer() {
  return (
    <footer className="bg-[#161616] text-stone-50">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col justify-between md:flex-row">
          <div className="">
            <h3 className="mb-4 text-lg font-semibold">
              {" "}
              PSS Technology, Inc.
            </h3>
            <p className="text-muted-foreground text-sm">
              Building the future of technology, one solution at a time.
            </p>
          </div>

          {/* <div>
            <h4 className="mb-4 text-sm font-semibold">Product</h4>
            <ul className="space-y-2 text-sm">
              {footerLinks.product.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          {/* <div>
            <h4 className="mb-4 text-sm font-semibold">Company</h4>
            <ul className="space-y-2 text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div> */}

          <div className="self-end">
            {/* <h4 className="mb-4 text-sm font-semibold">Legal</h4> */}
            <ul className="mt-4 flex flex-wrap gap-6 text-sm md:mt-0 md:gap-12">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-stone-50 transition-colors hover:text-white/80"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} PSS Technology, Inc. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-stone-50 transition-colors hover:text-white/80"
                  aria-label={social.name}
                >
                  <Icon className="size-5" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
