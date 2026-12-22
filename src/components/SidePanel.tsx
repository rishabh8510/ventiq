"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SidePanel({ isOpen, onClose }: SidePanelProps) {
  // Prevent background scroll when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dimmed Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9998] cursor-pointer"
          />

          {/* Offcanvas Sidebar Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-[420px] bg-white z-[9999] shadow-2xl flex flex-col justify-between overflow-y-auto p-8 sm:p-10 border-l border-zinc-200"
          >
            <div>
              {/* Top Row: Logo & Close Button */}
              <div className="flex items-center justify-between pb-6 border-b border-zinc-200/80 mb-8">
                <div className="relative h-10 w-36">
                  <Image
                    src="/images/logo-wide.png"
                    alt="Ventiq"
                    fill
                    className="object-contain object-left"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  aria-label="Close Side Panel"
                  className="w-10 h-10 rounded-full bg-[#F2F5F1] hover:bg-[#0E3A37] text-[#0E3A37] hover:text-white flex items-center justify-center transition duration-200 cursor-pointer shadow-xs"
                >
                  <i className="fa fa-times text-base" />
                </motion.button>
              </div>

              {/* Mobile Navigation Links (Visible on mobile/tablet) */}
              <div className="lg:hidden mb-8 pb-6 border-b border-zinc-200/80">
                <h5 className="text-xs font-bold text-zinc-400 uppercase tracking-wider mb-3">
                  Navigation
                </h5>
                <nav className="flex flex-col gap-2">
                  {[
                    { name: "Home", href: "#" },
                    { name: "About", href: "#about" },
                    { name: "Services", href: "#services" },
                    { name: "Projects", href: "#projects" },
                    { name: "Pricing", href: "#pricing" },
                    { name: "Blog", href: "#blog" },
                    { name: "Contact", href: "#contact" },
                  ].map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={onClose}
                      className="text-[#0B100D] hover:text-[#0E3A37] hover:translate-x-1.5 transition-all text-base font-semibold py-1.5 flex items-center justify-between group"
                    >
                      <span>{item.name}</span>
                      <i className="flaticon-common-arrow-right1 text-xs text-zinc-400 group-hover:text-[#0E3A37] transition" />
                    </Link>
                  ))}
                </nav>
              </div>

              {/* About Us Section */}
              <div className="space-y-4 mb-8">
                <h4 className="text-xl font-bold text-[#0B100D]">
                  About Us
                </h4>
                <p className="text-sm text-zinc-600 leading-relaxed font-normal">
                  Ventiq provides strategic venture capital consulting, fundraising support, investor readiness, and growth advisory services for founders and investors worldwide.
                </p>

                <div>
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block pt-1">
                    <Link
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#C8F8A9] text-[#0B100D] font-bold text-xs uppercase tracking-wider hover:bg-[#0E3A37] hover:text-white transition duration-300 shadow-sm"
                    >
                      <span>Get a Quote</span>
                      <i className="flaticon-common-right-arrow text-xs" />
                    </Link>
                  </motion.div>
                </div>
              </div>

              {/* Contact Us Section */}
              <div className="space-y-4 pt-6 border-t border-zinc-200/80 mb-8">
                <h4 className="text-xl font-bold text-[#0B100D]">
                  Contact Us
                </h4>

                <ul className="space-y-3.5 text-sm text-zinc-600 font-normal">
                  <li className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-[#F2F5F1] text-[#0E3A37] flex items-center justify-center shrink-0">
                      <i className="fa fa-phone-alt text-xs" />
                    </div>
                    <a href="tel:+1234567890" className="hover:text-[#0E3A37] transition font-medium">
                      +(123) 456 7890
                    </a>
                  </li>

                  <li className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-[#F2F5F1] text-[#0E3A37] flex items-center justify-center shrink-0">
                      <i className="fa fa-envelope text-xs" />
                    </div>
                    <a href="mailto:Finclix@help.us" className="hover:text-[#0E3A37] transition font-medium">
                      Finclix@help.us
                    </a>
                  </li>

                  <li className="flex items-center gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-[#F2F5F1] text-[#0E3A37] flex items-center justify-center shrink-0">
                      <i className="fa fa-globe text-xs" />
                    </div>
                    <span className="font-medium">
                      www.ventiq.com
                    </span>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-full bg-[#F2F5F1] text-[#0E3A37] flex items-center justify-center shrink-0 mt-0.5">
                      <i className="fa fa-map-marker-alt text-xs" />
                    </div>
                    <span className="leading-snug">
                      44 Danwers, NY City, USA, 70-102
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom: Social Media Links */}
            <div className="pt-6 border-t border-zinc-200/80">
              <div className="flex items-center gap-3">
                {[
                  { icon: <i className="fab fa-twitter text-xs" />, href: "#" },
                  { icon: <i className="fab fa-facebook-f text-xs" />, href: "#" },
                  { icon: <i className="fab fa-linkedin-in text-xs" />, href: "#" },
                  { icon: <i className="fab fa-instagram text-xs" />, href: "#" },
                ].map((item, idx) => (
                  <motion.div key={idx} whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.95 }}>
                    <Link
                      href={item.href}
                      className="w-10 h-10 rounded-full bg-[#F2F5F1] hover:bg-[#C8F8A9] text-[#0E3A37] hover:text-[#0B100D] flex items-center justify-center transition shadow-xs"
                    >
                      {item.icon}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
