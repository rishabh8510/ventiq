"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SidePanel from "@/components/SidePanel";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [sidePanelOpen, setSidePanelOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0E3A37]/95 backdrop-blur-md py-4 shadow-lg border-b border-white/10"
            : "bg-transparent py-6 border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Left: Brand Logo */}
          <Link href="/" className="relative flex items-center">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="relative h-10 w-36 sm:w-44 cursor-pointer"
            >
              <Image
                src="/images/logo-wide-white.png"
                alt="Ventiq"
                fill
                priority
                className="object-contain object-left"
              />
            </motion.div>
          </Link>

          {/* Center: Main Navigation Menu */}
          <nav className="hidden lg:flex items-center gap-8 xl:gap-10">
            {[
              { name: "HOME", href: "#" },
              { name: "PAGES", href: "#about" },
              { name: "SERVICE", href: "#services" },
              { name: "PROJECTS", href: "#projects" },
              { name: "BLOG", href: "#blog" },
            ].map((item, idx) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-semibold tracking-wider uppercase transition-colors relative py-1 ${
                  idx === 0 ? "text-[#C8F8A9]" : "text-white hover:text-[#C8F8A9]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right: Phone Call Pill + Exact Matching Side Panel Hamburger Toggler */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Phone Call Button */}
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="tel:+(123)4567890"
              className="hidden sm:inline-flex items-center gap-3 pl-2 pr-5 py-2 rounded-full border border-white/20 text-white hover:border-[#C8F8A9] transition duration-300 text-xs font-semibold backdrop-blur-sm"
            >
              <div className="w-10 h-10 rounded-full bg-[#183D3A] flex items-center justify-center text-[#C8F8A9] shrink-0">
                <i className="flaticon-common-call text-lg" />
              </div>
              <span>Call: +(123) 456 7890</span>
            </motion.a>

            {/* Exact Live Site Side Panel Toggler Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSidePanelOpen(true)}
              aria-label="Open Navigation Sidebar"
              className="w-12 h-12 rounded-full border border-white/15 bg-white/5 hover:bg-[#C8F8A9] flex items-center justify-center transition-all duration-300 backdrop-blur-sm cursor-pointer group shadow-sm"
            >
              <div className="flex flex-col gap-1.5 w-5 items-center justify-center">
                <span className="block h-0.5 w-5 bg-[#C8F8A9] group-hover:bg-[#0B100D] transition-colors duration-300 rounded-full" />
                <span className="block h-0.5 w-3.5 group-hover:w-5 bg-[#C8F8A9] group-hover:bg-[#0B100D] transition-all duration-300 self-start rounded-full" />
                <span className="block h-0.5 w-5 bg-[#C8F8A9] group-hover:bg-[#0B100D] transition-colors duration-300 rounded-full" />
              </div>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Offcanvas Side Panel Drawer */}
      <SidePanel
        isOpen={sidePanelOpen}
        onClose={() => setSidePanelOpen(false)}
      />
    </>
  );
}
