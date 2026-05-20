"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About Us", href: "/about" },
    { label: "Doctors", href: "/doctors" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/20 shadow-sm transition-all duration-300">
      <div className="flex justify-between items-center max-w-container-max mx-auto px-6 md:px-margin-desktop w-full py-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center transition-transform group-hover:scale-105">
            <div className="w-4 h-4 bg-white rounded-full"></div>
          </div>
          <span className="font-headline-md text-headline-sm md:text-headline-md font-bold text-primary tracking-tight">
            Apollo Clinic
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-label-md text-label-md transition-all duration-200 py-1 hover:text-primary ${
                  isActive
                    ? "text-primary font-bold border-b-2 border-primary"
                    : "text-secondary font-medium"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* Action Button & Hamburger */}
        <div className="flex items-center gap-4">
          <Link
            href="/contact"
            className="hidden sm:inline-block bg-primary text-on-primary px-6 py-2.5 rounded-full font-label-md text-label-md hover:bg-primary-container hover:shadow-md transition-all duration-200 active:scale-95 text-center"
          >
            Book Now
          </Link>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-primary focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            <span className="material-symbols-outlined text-2xl">
              {isOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-surface border-b border-outline-variant/30 shadow-lg px-6 py-4 flex flex-col gap-4 animate-in slide-in-from-top duration-200">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-base font-semibold py-2 px-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-primary-fixed text-on-primary-fixed"
                    : "text-secondary hover:bg-surface-container-low hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="w-full bg-primary text-on-primary py-3 rounded-full text-center font-bold mt-2 hover:bg-primary-container transition-all"
          >
            Book Now
          </Link>
        </div>
      )}
    </nav>
  );
}
