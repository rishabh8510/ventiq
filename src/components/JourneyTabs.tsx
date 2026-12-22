"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animations";

export default function JourneyTabs() {
  const [activeTab, setActiveTab] = useState<"mission" | "vision" | "philosophy">("mission");

  const tabDetails = {
    mission: {
      title: "Our Mission",
      desc: "We help founders navigate the complex venture capital landscape with expert guidance, from seed funding to Series C and exit planning.",
      bullets: ["Protecting your company", "We offer you solutions"]
    },
    vision: {
      title: "Our Vision",
      desc: "We help founders navigate the complex venture capital landscape with expert guidance, from seed funding to Series C and exit planning.",
      bullets: ["Protecting your company", "We offer you solutions"]
    },
    philosophy: {
      title: "Our Philosophy",
      desc: "We help founders navigate the complex venture capital landscape with expert guidance, from seed funding to Series C and exit planning.",
      bullets: ["Protecting your company", "We offer you solutions"]
    }
  };

  return (
    <section className="relative bg-white pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header (Centered) */}
        <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16 space-y-4">
          <Reveal direction="down" delay={0.05} distance={35}>
            <div>
              <span className="ventiq-badge">
                Our Benifits
              </span>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.15} distance={65}>
            <h2 className="section-heading">
              You Have Full Control of Your Fundraising Journey
            </h2>
          </Reveal>
        </div>

        {/* 2 Main Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-12">
          
          {/* Left: 2 Items */}
          <div className="lg:col-span-7">
            <StaggerContainer
              staggerDelay={0.15}
              className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-6 h-full"
            >
              {/* Item 1: VC Advisory */}
              <StaggerItem className="h-full">
                <div className="group flex flex-col justify-between bg-transparent border-0 p-0 shadow-none h-full">
                  <div>
                    <div className="rounded-[10px] overflow-hidden mb-5 aspect-[4/3] relative">
                      <Image
                        src="/images/img1.jpg"
                        alt="VC Advisory"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                        className="object-cover rounded-[10px] group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="card-title text-[#0B100D] group-hover:text-[#0E3A37] transition mb-2">
                      VC Advisory
                    </h3>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                      We provide end-to-end management advisory, from LP structuring to execution.
                    </p>
                  </div>
                  <div>
                    <Link
                      href="#contact"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B100D] hover:text-[#0E3A37] transition group/link"
                    >
                      <span>Read More</span>
                      <i className="flaticon-common-right-arrow text-sm text-[#0E3A37] group-hover/link:translate-x-1.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>

              {/* Item 2: Fund Management */}
              <StaggerItem className="h-full">
                <div className="group flex flex-col justify-between bg-transparent border-0 p-0 shadow-none h-full">
                  <div>
                    <div className="rounded-[10px] overflow-hidden mb-5 aspect-[4/3] relative">
                      <Image
                        src="/images/img2-1.jpg"
                        alt="Fund Management"
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                        className="object-cover rounded-[10px] group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <h3 className="card-title text-[#0B100D] group-hover:text-[#0E3A37] transition mb-2">
                      Fund Management
                    </h3>
                    <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                      We provide end-to-end management advisory, from LP structuring to execution.
                    </p>
                  </div>
                  <div>
                    <Link
                      href="#contact"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B100D] hover:text-[#0E3A37] transition group/link"
                    >
                      <span>Read More</span>
                      <i className="flaticon-common-right-arrow text-sm text-[#0E3A37] group-hover/link:translate-x-1.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>

          {/* Right: Dark Box with Tab switching animation */}
          <div className="lg:col-span-5 relative rounded-[10px] overflow-hidden p-8 sm:p-10 md:p-12 shadow-xl border border-white/10 flex flex-col justify-between min-h-[460px]">
            {/* Background Image */}
            <Image
              src="/images/bg11.jpg"
              alt="Advisory Background"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />

            {/* Dark Teal Background Overlay */}
            <div className="absolute inset-0 bg-[#0E3A37]/95" />

            {/* Ambient Blur Glow Effects */}
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#3B8B8A]/35 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-[#C8F8A9]/15 blur-3xl pointer-events-none" />

            {/* Foreground Interactive Content */}
            <div className="relative z-10 flex flex-col justify-between h-full space-y-8">
              
              {/* White Rounded Tab Capsule Bar */}
              <div className="inline-flex items-center bg-white rounded-full p-1.5 shadow-sm w-fit max-w-full">
                {(["mission", "vision", "philosophy"] as const).map((tabKey) => {
                  const isActive = activeTab === tabKey;
                  const label = tabKey.charAt(0).toUpperCase() + tabKey.slice(1);
                  return (
                    <motion.button
                      key={tabKey}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab(tabKey)}
                      className={`px-5 sm:px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 relative ${
                        isActive
                          ? "bg-gradient-to-r from-[#0E3A37] to-[#3B8B8A] text-white shadow-md"
                          : "text-[#0E3A37] hover:text-[#3B8B8A] bg-transparent"
                      }`}
                    >
                      {label}
                    </motion.button>
                  );
                })}
              </div>

              {/* Animated Tab Content with Directional Flow */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 25 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -25 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4"
                >
                  <h3 className="card-title text-white">
                    {tabDetails[activeTab].title}
                  </h3>

                  <p className="text-zinc-200 text-sm sm:text-base leading-8">
                    {tabDetails[activeTab].desc}
                  </p>

                  <ul className="space-y-3 pt-2">
                    {tabDetails[activeTab].bullets.map((point, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-white font-medium text-sm sm:text-base">
                        <span className="w-5 h-5 rounded-full bg-[#C8F8A9] flex items-center justify-center text-[#0E3A37] shrink-0">
                          <i className="fas fa-check text-[9px]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
