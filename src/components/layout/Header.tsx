"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Shield } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/database", label: "Database" },
  { href: "/report", label: "Report a Scammer" },
  { href: "/disclaimers", label: "Disclaimers" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-primary text-white">
      <div className="container-narrow flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-wide transition-opacity hover:opacity-80">
          <Shield size={24} className="transition-transform hover:rotate-12" />
          TRADESCAM
        </Link>
        <nav className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm uppercase tracking-wider text-white/80 transition-all hover:text-white hover:-translate-y-px"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <button
          className="md:hidden cursor-pointer transition-transform hover:scale-110"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen
            ? <X size={24} className="animate-scale-in" />
            : <Menu size={24} className="animate-scale-in" />
          }
        </button>
      </div>
      {mobileMenuOpen && (
        <nav className="md:hidden border-t border-white/20 px-4 pb-4 animate-fade-in-down">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="block py-3 text-sm uppercase tracking-wider text-white/80 hover:text-white hover:pl-2 transition-all animate-fade-in-up"
              style={{ animationDelay: `${index * 60}ms` }}
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
