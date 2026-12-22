"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animations";

export default function Footer() {
  const [emailInput, setEmailInput] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4000);
      setEmailInput("");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#052221] text-white w-full overflow-hidden p-0 m-0">
      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-20">
        
        {/* Top Newsletter Strip */}
        <Reveal direction="up" className="flex flex-col md:flex-row items-center justify-between pb-12 border-b border-white/10 gap-8">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-full bg-[#183130] flex items-center justify-center text-[#C8F8A9] shrink-0 text-4xl">
              <i className="flaticon-common-envelope3" />
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
              Subscribe to<br />Newsletter
            </h3>
          </div>

          {/* Newsletter Capsule Input */}
          <div className="w-full md:w-auto">
            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#C8F8A9] text-[#0B100D] font-bold px-8 py-4 rounded-full text-sm shadow-md">
                <i className="fas fa-check text-sm" />
                <span>Subscribed successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="relative flex items-center w-full max-w-lg">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Your Email Address"
                  required
                  className="w-full bg-[#183130] text-white placeholder-zinc-400 text-sm h-16 pl-8 pr-20 rounded-full border border-white/5 focus:outline-none focus:border-[#C8F8A9] transition"
                />
                <button
                  type="submit"
                  aria-label="Submit"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-[#C8F8A9] hover:bg-white text-[#0B100D] flex items-center justify-center transition shadow-md hover:scale-105 active:scale-95"
                >
                  <i className="fa fa-arrow-right text-base text-[#0B100D]" />
                </button>
              </form>
            )}
          </div>
        </Reveal>

        {/* 4 Main Footer Columns with Stagger */}
        <StaggerContainer
          staggerDelay={0.1}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 py-16"
        >
          {/* Col 1: Brand Info (4 cols) */}
          <StaggerItem className="lg:col-span-4 space-y-6">
            <div className="relative h-11 w-48">
              <Image
                src="/images/logo-wide-white.png"
                alt="Ventiq"
                fill
                sizes="(max-width: 768px) 192px, 200px"
                className="object-contain object-left"
              />
            </div>

            <p className="text-sm text-zinc-300 leading-relaxed max-w-sm">
              Everyone With High And Useful<br />Reward For His/Her Trading
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: <i className="fab fa-twitter text-sm" />, href: "#" },
                { icon: <i className="fab fa-facebook-f text-sm" />, href: "#" },
                { icon: <i className="fab fa-youtube text-sm" />, href: "#" },
                { icon: <i className="fab fa-linkedin-in text-sm" />, href: "#" },
              ].map((item, idx) => (
                <motion.div key={idx} whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href={item.href}
                    className="w-10 h-10 rounded-full bg-[#183130] hover:bg-[#C8F8A9] text-white hover:text-[#0B100D] flex items-center justify-center transition"
                  >
                    {item.icon}
                  </Link>
                </motion.div>
              ))}
            </div>
          </StaggerItem>

          {/* Col 2: Company Links (2 cols) */}
          <StaggerItem className="lg:col-span-2 space-y-5">
            <h4 className="text-lg font-bold text-white">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-zinc-300 font-normal">
              {["About", "Awards", "Contact", "Expertise", "Blog"].map((name, idx) => (
                <li key={idx}>
                  <Link href="#about" className="hover:text-[#C8F8A9] transition inline-block hover:translate-x-1 duration-200">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Col 3: Services Links (3 cols) */}
          <StaggerItem className="lg:col-span-3 space-y-5">
            <h4 className="text-lg font-bold text-white">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-zinc-300 font-normal">
              {["Fund Structuring", "Deal Flow Advisory", "Investor Relations", "Due Diligence", "Exit Strategy"].map((name, idx) => (
                <li key={idx}>
                  <Link href="#services" className="hover:text-[#C8F8A9] transition inline-block hover:translate-x-1 duration-200">
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Col 4: Contact Us (3 cols) */}
          <StaggerItem className="lg:col-span-3 space-y-5">
            <h4 className="text-lg font-bold text-white">
              Contact Us
            </h4>
            <ul className="space-y-4 text-sm text-zinc-300 font-normal">
              <li className="flex items-center gap-3">
                <i className="flaticon-common-call text-xl text-[#C8F8A9]" />
                <a href="tel:+1050055900" className="hover:text-[#C8F8A9] transition">
                  +10500-55-900
                </a>
              </li>
              <li className="flex items-center gap-3">
                <i className="flaticon-common-envelope3 text-xl text-[#C8F8A9]" />
                <a href="mailto:Finclix@help.us" className="hover:text-[#C8F8A9] transition">
                  Finclix@help.us
                </a>
              </li>
              <li className="flex items-start gap-3">
                <i className="fas fa-map-marker-alt text-xl text-[#C8F8A9] mt-1" />
                <span>44 Danwers, NY City, USA, 70-102</span>
              </li>
            </ul>
          </StaggerItem>
        </StaggerContainer>

      </div>

      {/* Full-Width Bottom Copyright Bar */}
      <div className="w-full bg-[#031817] py-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
          <p className="text-xs text-zinc-400 font-normal">
            Copyright © 2026 ventiq. All Rights Reserved
          </p>

          {/* Back to top circular button */}
          <motion.button
            whileHover={{ scale: 1.1, y: -3 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-[#C8F8A9] hover:bg-white text-[#0B100D] flex items-center justify-center transition shadow-lg shrink-0 cursor-pointer"
          >
            <i className="fa fa-arrow-up text-base" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
