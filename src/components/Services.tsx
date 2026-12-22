"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem, Pulse } from "@/components/animations";

export default function Services() {
  const serviceList = [
    {
      id: 1,
      title: "Seed & Series A Advisory",
      iconClass: "flaticon-finance-target-audience",
      desc: "Expert guidance for early-stage founders navigating their first institutional",
      bullets: [
        "Proven record of successful fundraising",
        "Every startup deserves strategic capital",
        "Building investor-ready businesses"
      ]
    },
    {
      id: 2,
      title: "Exit Strategy Advisory",
      iconClass: "flaticon-finance-digital-campaign",
      desc: "Expert guidance for early-stage founders navigating their first institutional",
      bullets: [
        "Proven record of successful fundraising",
        "Every startup deserves strategic capital",
        "Building investor-ready businesses"
      ]
    },
    {
      id: 3,
      title: "Growth Equity Strategy",
      iconClass: "flaticon-finance-growth",
      desc: "Expert guidance for early-stage founders navigating their first institutional",
      bullets: [
        "Proven record of successful fundraising",
        "Every startup deserves strategic capital",
        "Building investor-ready businesses"
      ]
    },
    {
      id: 4,
      title: "LP Relations Structuring",
      iconClass: "flaticon-finance-rocket",
      desc: "Expert guidance for early-stage founders navigating predatory equity",
      bullets: [
        "Proven record of successful fundraising",
        "Every startup deserves strategic capital",
        "Building investor-ready businesses"
      ]
    }
  ];

  return (
    <section id="services" className="relative bg-white pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      {/* Giant Background Watermark VENTIQ */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 text-[140px] md:text-[200px] font-black tracking-[0.25em] text-[#0E3A37]/[0.03] select-none pointer-events-none uppercase">
        VENTIQ
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-10 space-y-3">
          <Reveal direction="down" delay={0.05} distance={35}>
            <div>
              <span className="ventiq-badge">
                Services We Provide
              </span>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.15} distance={65}>
            <h2 className="section-heading">
              Expert guidance for founders and investors at every stage
            </h2>
          </Reveal>
        </div>

        {/* 4 Cards Grid with Compact Height & Proportionate Spacing */}
        <StaggerContainer
          staggerDelay={0.15}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-10"
        >
          {serviceList.map((srv, idx) => (
            <StaggerItem key={srv.id} className="h-full">
              <motion.div
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group bg-[#F8FAF7] rounded-2xl md:rounded-3xl p-5 sm:p-6 hover:bg-white hover:shadow-xl transition-all duration-300 border border-zinc-200/70 flex flex-col justify-between h-full"
              >
                <div>
                  {/* Flaticon Icon Box with gentle pulse */}
                  <Pulse scaleTo={1.08} duration={2.5 + idx * 0.3} className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-white group-hover:bg-[#C8F8A9] flex items-center justify-center mb-4 shadow-xs transition duration-300 text-[38px] sm:text-[42px] text-[#0E3A37] group-hover:text-[#0B100D]">
                    <i className={srv.iconClass} />
                  </Pulse>

                  {/* Title */}
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B3130] mb-2 group-hover:text-[#0E3A37] transition leading-snug">
                    {srv.title}
                  </h3>

                  {/* Description */}
                  <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed mb-4">
                    {srv.desc}
                  </p>

                  {/* Bullets with check icon */}
                  <ul className="space-y-2 mb-5 border-t border-zinc-200/50 pt-3.5">
                    {srv.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2 text-xs text-zinc-600 font-medium">
                        <span className="w-3.5 h-3.5 rounded-full bg-[#0E3A37] text-[#C8F8A9] flex items-center justify-center shrink-0 mt-0.5">
                          <i className="fas fa-check text-[7.5px]" />
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Link with pill arrow */}
                <div className="pt-3.5 border-t border-zinc-200/50">
                  <Link
                    href="#contact"
                    className="inline-flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-[#0E3A37]"
                  >
                    <span>Book Consultation</span>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0B100D] group-hover:bg-[#C8F8A9] text-white group-hover:text-[#0B100D] flex items-center justify-center transition group-hover:translate-x-1 shadow-xs">
                      <i className="flaticon-common-arrow-right1 text-xs" />
                    </div>
                  </Link>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom Banner Bar with Directional Slide In */}
        <div className="max-w-2xl mx-auto rounded-full bg-[#F8FAF7] border border-zinc-200/80 px-7 py-3 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-zinc-700 shadow-sm hover:shadow-md transition">
          <Reveal direction="left" distance={45} className="flex items-center gap-3">
            <Pulse scaleTo={1.1} duration={2.2}>
              <div className="w-11 h-11 rounded-full bg-[#C8F8A9] text-[#0E3A37] flex items-center justify-center shrink-0">
                <i className="flaticon-finance-targeting text-2xl" />
              </div>
            </Pulse>
            <span>Discover top-tier Insurance Services for you.</span>
          </Reveal>

          <Reveal direction="right" distance={45}>
            <Link
              href="#services"
              className="flex items-center gap-2 font-bold text-[#0E3A37] hover:text-[#3B8B8A] transition shrink-0"
            >
              <span>Know All Services</span>
              <i className="flaticon-common-arrow-right1 text-lg" />
            </Link>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
