import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Building2, Mail, User } from "lucide-react";
import { Label } from "@radix-ui/react-label";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
};

const ContactSection: React.FC<Props> = ({ className }) => {
  return (
    <section
      id="contact"
      className={cn(
        "relative z-[1000] container mx-auto bg-transparent pb-20",
        className,
      )}
    >
      <div className="container mx-auto px-6 lg:px-20">
        {/* Form Section */}
        <div className="p-8 md:p-12">
          <h2 className="mb-12 text-center text-3xl font-bold text-white uppercase md:text-4xl lg:text-5xl">
            Ready to Transform Your Data?
          </h2>

          <form className="mx-auto max-w-2xl space-y-6">
            {/* Two side-by-side inputs */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputGroup>
                <InputGroupAddon>
                  <Mail className="size-4 text-white" />
                </InputGroupAddon>
                <InputGroupInput
                  id="email"
                  type="email"
                  placeholder="Email address"
                  className="h-12 border-white/20 bg-transparent text-white placeholder:text-white/50 focus-visible:border-orange-500 focus-visible:ring-orange-500/50"
                />
              </InputGroup>
              <InputGroup>
                <InputGroupAddon>
                  <Building2 className="size-4 text-white" />
                </InputGroupAddon>
                <InputGroupInput
                  id="company-name"
                  type="text"
                  placeholder="Company name"
                  className="h-12 border-white/20 bg-transparent text-white placeholder:text-white/50 focus-visible:border-orange-500 focus-visible:ring-orange-500/50"
                />
              </InputGroup>
            </div>

            {/* Full Name Input */}
            <div className="space-y-2">
              <InputGroup>
                <InputGroupAddon>
                  <User className="size-4 text-white" />
                </InputGroupAddon>
                <InputGroupInput
                  id="full-name"
                  type="text"
                  placeholder="Full Name"
                  className="h-12 border-white/20 bg-transparent text-white placeholder:text-white/50 focus-visible:border-orange-500 focus-visible:ring-orange-500/50"
                />
              </InputGroup>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-4">
              <Button
                type="submit"
                className="h-14 bg-[#DC2626] px-8 text-lg font-bold text-white uppercase hover:bg-[#B91C1C]"
              >
                Request Consultation
              </Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
