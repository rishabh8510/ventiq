"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, Counter, Float, Pulse } from "@/components/animations";

export default function CtaStats() {
  return (
    <section id="contact" className="relative bg-white pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Giant Rounded Box Wrapper with meeting room background photo */}
        <div className="relative rounded-3xl md:rounded-[40px] overflow-hidden py-10 md:py-16 px-5 sm:px-10 md:px-16 lg:px-20 shadow-2xl">
          {/* Background Photo with Next.js Image */}
          <Image
            src="/images/bg11-1.jpg"
            alt="Meeting team"
            fill
            sizes="100vw"
            className="object-cover"
          />

          {/* Deep Teal Color Overlay */}
          <div className="absolute inset-0 bg-[#0E3A37]/92 backdrop-blur-[2px]" />

          {/* Foreground Content */}
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content (8 cols) */}
            <div className="lg:col-span-8 space-y-6">
              <Reveal direction="left" delay={0.1} distance={65}>
                <h2 className="hero-heading text-white max-w-2xl leading-[1.12]">
                  Ready to raise your next round? Let&apos;s talk.
                </h2>
              </Reveal>

              <Reveal direction="right" delay={0.2} distance={55}>
                <p className="text-zinc-200 text-sm md:text-base leading-relaxed max-w-xl">
                  Our venture capital consultants are ready to help you navigate the fundraising landscape, build investor relationships, and close your next round successfully.
                </p>
              </Reveal>

              {/* Thin Divider Line with Counters from BOTTOM */}
              <Reveal direction="up" delay={0.28} distance={45} className="w-full border-t border-white/20 pt-8 mt-8">
                {/* 97% & 65% Counters - Re-triggers count-up on every view */}
                <div className="flex items-center gap-12 sm:gap-16">
                  <div>
                    <span className="text-5xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight">
                      <Counter value={97} suffix="%" />
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-zinc-300 mt-2">
                      Client Satisfaction
                    </p>
                  </div>

                  <div>
                    <span className="text-5xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight">
                      <Counter value={65} suffix="%" />
                    </span>
                    <p className="text-xs sm:text-sm font-semibold text-zinc-300 mt-2">
                      Portfolio Success
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Giant Circular Button from RIGHT */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <Reveal direction="right" delay={0.2} distance={60}>
                <Float duration={3.5} yOffset={8}>
                  <Pulse scaleTo={1.05} duration={2.8}>
                    <motion.div whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}>
                      <Link
                        href="#contact"
                        className="w-40 h-40 sm:w-48 sm:h-48 rounded-full bg-[#C8F8A9] hover:bg-white text-[#0B100D] transition-colors duration-300 shadow-2xl flex flex-col items-center justify-center p-6 text-center group cursor-pointer shrink-0"
                      >
                        <span className="text-base sm:text-lg font-bold leading-tight">
                          Contact With<br />Us
                        </span>
                        <i className="flaticon-common-arrow-right1 text-3xl text-[#0E3A37] mt-3 group-hover:translate-x-2 transition-transform" />
                      </Link>
                    </motion.div>
                  </Pulse>
                </Float>
              </Reveal>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
