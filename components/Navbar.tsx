"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 backdrop-blur-xl bg-gray-900/80 border-b border-white/10 text-white"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 md:px-10 py-4">

        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
  TechStore
</Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <NavItem href="/" label="Home" />
          <NavItem href="/products" label="Products" />
          <NavItem href="/services" label="Services" />
          <NavItem href="/contact" label="Contact" />
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mx-4 mb-4 rounded-2xl bg-gray-800/90 backdrop-blur-xl border border-white/10 p-5 space-y-4"
          >
            <MobileItem href="/" label="Home" setOpen={setOpen} />
            <MobileItem href="/products" label="Products" setOpen={setOpen} />
            <MobileItem href="/services" label="Services" setOpen={setOpen} />
            <MobileItem href="/contact" label="Contact" setOpen={setOpen} />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* =========================
   TYPES
========================= */
type NavItemProps = {
  href: string;
  label: string;
};

type MobileItemProps = {
  href: string;
  label: string;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

/* =========================
   Desktop Nav Item
========================= */
function NavItem({ href, label }: NavItemProps) {
  return (
    <Link href={href} className="relative group transition">
      <span className="text-gray-300 group-hover:text-white transition">
        {label}
      </span>

      {/* Underline Animation */}
      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-400 group-hover:w-full transition-all duration-300"></span>
    </Link>
  );
}

/* =========================
   Mobile Nav Item
========================= */
function MobileItem({ href, label, setOpen }: MobileItemProps) {
  return (
    <Link
      href={href}
      onClick={() => setOpen(false)}
      className="block px-3 py-2 rounded-lg hover:bg-white/10 transition"
    >
      {label}
    </Link>
  );
}