"use client";

import { useState } from "react";
import ContactModal from "@/components/contact-modal";
import NavMenu from "@/app/_components/nav-menu";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  return (
    <>
      <ContactModal
        open={contactModalOpen}
        onOpenChange={setContactModalOpen}
      />
      <header className="container mx-auto w-full bg-[#0a0a0a] py-2">
        <NavMenu
          contactModalOpen={contactModalOpen}
          setContactModalOpen={setContactModalOpen}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />
      </header>
    </>
  );
}
