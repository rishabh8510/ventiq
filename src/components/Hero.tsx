"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, Float, Pulse } from "@/components/animations";

export default function Hero() {
  return (
    <section className="relative bg-[#0E3A37] text-white overflow-hidden">
      {/* Background Fluted Glass Vertical Lines Design */}
      <div
        className="absolute top-0 left-0 right-0 h-[680px] md:h-[750px] bg-cover bg-center bg-no-repeat pointer-events-none opacity-30 z-0"
        style={{ backgroundImage: "url('/images/glas.png')" }}
      />

      {/* Top Text Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 md:pt-48 pb-16 md:pb-20">
        
        {/* Top Pill Badge: Slides down from TOP */}
        <Reveal direction="down" delay={0.1} distance={40} className="mb-6">
          <Pulse scaleTo={1.05} duration={3} className="inline-block">
            <span className="inline-block px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C8F8A9] text-[#0B100D] shadow-md border border-[#C8F8A9]">
              Growth, Innovation, and Success
            </span>
          </Pulse>
        </Reveal>

        {/* Headline & Subtext Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          {/* Left: Giant Title - Slides in from LEFT */}
          <div className="lg:col-span-8">
            <Reveal direction="left" delay={0.15} duration={0.8} distance={70}>
              <h1 className="hero-heading">
                Guiding Growth <br className="hidden sm:inline" />
                Through Strategic <br className="hidden sm:inline" />
                Funding
              </h1>
            </Reveal>
          </div>

          {/* Right: Paragraph - Slides in from RIGHT & Button from BOTTOM */}
          <div className="lg:col-span-4 space-y-6">
            <Reveal direction="right" delay={0.25} duration={0.8} distance={60}>
              <p className="text-[#A3B8B5] text-base leading-relaxed">
                Strategic venture capital consulting, fundraising support, investor readiness, and growth advisory services for startups and investors.
              </p>
            </Reveal>

            <Reveal direction="up" delay={0.35} duration={0.7} distance={45}>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link
                  href="#about"
                  className="inline-flex items-center gap-3 pl-8 pr-3 py-3 rounded-full bg-[#C8F8A9] text-[#0B100D] font-bold text-sm hover:bg-white transition duration-300 group shadow-lg"
                >
                  <span>Discover More</span>
                  <div className="w-10 h-10 rounded-full bg-[#0B100D] text-[#C8F8A9] flex items-center justify-center group-hover:bg-[#0E3A37] transition">
                    <i className="flaticon-common-right-arrow text-base" />
                  </div>
                </Link>
              </motion.div>
            </Reveal>
          </div>
        </div>

      </div>

      {/* Full-width Banner Image Section */}
      <div className="relative z-10 w-full">
        <div className="relative w-full h-[550px] md:h-[750px] overflow-hidden shadow-2xl">
          <Image
            src="/images/blog3.jpg"
            alt="Guiding Growth Through Strategic Funding"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

          {/* Bottom Right Floating Card */}
          <Reveal
            direction="up"
            delay={0.2}
            duration={0.8}
            distance={50}
            className="absolute bottom-4 left-4 right-4 sm:left-auto sm:bottom-6 sm:right-6 md:bottom-12 md:right-12 lg:right-20 w-auto sm:w-full sm:max-w-sm"
          >
            <Float duration={3.5} yOffset={10}>
              <div className="bg-[#0B2523]/95 backdrop-blur-md rounded-2xl p-6 md:p-8 border border-white/10 shadow-2xl hover:border-[#C8F8A9]/40 transition-all duration-300">
                <div className="w-[75px] h-[75px] rounded-full bg-[#163D39] flex items-center justify-center text-[#C8F8A9] mb-4">
                  <i className="flaticon-finance-targeting text-4xl" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  investor readiness
                </h3>

                <p className="text-xs text-[#A3B8B5] leading-relaxed mb-6">
                  We work with leading VC firms and angel networks to deliver reliable funding guidance and expert
                </p>

                <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                  <Link
                    href="#contact"
                    className="flex items-center justify-between w-full px-5 py-3.5 rounded-xl bg-[#C8F8A9] hover:bg-white text-[#0B100D] font-bold text-xs transition duration-300 shadow-md"
                  >
                    <span>Get Your Free VC Consultation</span>
                    <i className="flaticon-common-arrow-right1 text-xl" />
                  </Link>
                </motion.div>
              </div>
            </Float>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
