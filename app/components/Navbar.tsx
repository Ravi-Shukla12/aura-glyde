"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

const NAV_LINKS = [
  { name: "Blinds", href: "/blinds" },
  { name: "Shades", href: "/shades" },
  { name: "Shutters", href: "/shutters" },
  { name: "Curtains", href: "/curtains" },
  { name: "Smart Automation", href: "/automation" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        className={`pointer-events-auto mx-auto px-6 ${
          scrolled
            ? "bg-[#f8f5f0]/90 backdrop-blur-md border-b border-[#c4a46b]/25"
            : "bg-transparent"
        } transition-colors duration-500`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Image quality={90} 
              src="/icons/logo.png"
              alt="Aura Glyde logo"
              width={130}
              height={44}
              priority
              className="object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center gap-6 text-xs md:text-sm tracking-[0.22em] uppercase text-warm-ink/70">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-gold transition-colors duration-300"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="h-10 px-5 flex items-center justify-center gap-2 rounded-full border border-[#c4a46b]/40 bg-white/70 text-warm-ink text-xs font-medium tracking-wide hover:bg-gold hover:text-warm-ink hover:-translate-y-0.5 transition-all duration-300 ease-out"
            >
              Book Consultation
            </Link>
            <button
              onClick={() => setOpen(true)}
              className="md:hidden p-2 text-warm-ink hover:text-gold transition-colors"
              aria-label="Open menu"
            >
              ☰
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 z-50 bg-[#f8f5f0] flex flex-col items-center justify-center gap-8"
            onClick={() => setOpen(false)}
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-4xl md:text-5xl font-light tracking-tight text-warm-ink hover:text-gold transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-8 h-11 px-6 flex items-center justify-center gap-2 rounded-full border border-[#c4a46b]/50 bg-white text-warm-ink text-sm font-medium tracking-wide hover:bg-gold hover:text-warm-ink transition-all duration-300"
            >
              Book Consultation
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
