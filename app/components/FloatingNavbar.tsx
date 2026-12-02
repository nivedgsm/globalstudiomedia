"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function FloatingNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="absolute top-4 md:top-6 left-1/2 -translate-x-1/2 z-50 w-[95%] md:w-auto">
      <div className="flex items-center justify-between md:justify-center gap-4 md:gap-8 px-4 md:px-8 py-2 md:py-3 bg-black/80 backdrop-blur-md border border-neutral-800 rounded-full">

        {/* Logo */}
        <a href="#top" className="flex items-center">
          <img
            src="/logo.png"
            alt="GSM Logo"
            className="h-8 md:h-12 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-6 text-sm text-gray-300">
          <li>
            <a href="#services" className="hover:text-white transition">
              Services
            </a>
          </li>
          <li>
            <a href="#process" className="hover:text-white transition">
              Process
            </a>
          </li>
          <li>
            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </li>
        </ul>

        {/* CTA (desktop only) */}
        <a
          href="#contact"
          className="hidden md:inline-block ml-2 px-4 py-2 text-sm bg-red-600 hover:bg-red-700 transition rounded-full"
        >
          Let’s Talk
        </a>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="mt-3 bg-black/90 backdrop-blur-md border border-neutral-800 rounded-2xl p-4 flex flex-col gap-4 text-gray-300 md:hidden">
          <a href="#services" onClick={() => setOpen(false)}>
            Services
          </a>
          <a href="#process" onClick={() => setOpen(false)}>
            Process
          </a>
          <a href="#contact" onClick={() => setOpen(false)}>
            Contact
          </a>

          <a
            href="#contact"
            className="mt-2 text-center px-4 py-2 bg-red-600 hover:bg-red-700 transition rounded-full text-white"
            onClick={() => setOpen(false)}
          >
            Let’s Talk
          </a>
        </div>
      )}
    </nav>
  );
}