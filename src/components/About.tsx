"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, Float, Pulse, Counter } from "@/components/animations";

export default function About() {
  return (
    <section id="about" className="relative bg-white pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Giant Rounded Box Wrapper */}
        <div className="bg-[#F8FAF7] rounded-3xl md:rounded-[40px] p-5 sm:p-8 md:p-12 border border-zinc-200/80">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: 3 Images Composition & 25 Years Badge (6 cols) */}
            <div className="lg:col-span-6 relative">
              <Reveal direction="left" duration={0.8} distance={60}>
                <div className="grid grid-cols-12 gap-4 items-center">
                  {/* Main Large Image */}
                  <div className="col-span-7 rounded-3xl overflow-hidden shadow-md group">
                    <Image
                      src="/images/ab1.jpg"
                      alt="About Ventiq team"
                      width={400}
                      height={400}
                      className="w-full h-[400px] object-cover rounded-3xl group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>

                  {/* Stacked 2 Images */}
                  <div className="col-span-5 space-y-4">
                    <div className="rounded-2xl overflow-hidden shadow-md group">
                      <Image
                        src="/images/ab2.jpg"
                        alt="Advisory session"
                        width={200}
                        height={190}
                        className="w-full h-[190px] object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="rounded-2xl overflow-hidden shadow-md group">
                      <Image
                        src="/images/ab3.jpg"
                        alt="Deal structuring"
                        width={200}
                        height={190}
                        className="w-full h-[190px] object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  {/* Floating + Pulsing Round Badge: 25+ Years of Experience */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <Float duration={3.5} yOffset={8}>
                      <Pulse scaleTo={1.05} duration={3}>
                        <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-[#C8F8A9] border-4 border-white shadow-2xl flex flex-col items-center justify-center text-[#0B100D] text-center p-2">
                          <span className="text-2xl md:text-3xl font-black leading-none">
                            <Counter value={25} suffix="+" />
                          </span>
                          <span className="text-xs font-bold uppercase tracking-wider leading-tight mt-1">
                            Years Of Experience
                          </span>
                        </div>
                      </Pulse>
                    </Float>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right Column: Text & Features (6 cols) */}
            <div className="lg:col-span-6 space-y-6">
              <Reveal direction="down" delay={0.05} distance={35}>
                <div>
                  <span className="ventiq-badge">
                    About Company
                  </span>
                </div>
              </Reveal>

              <Reveal direction="left" delay={0.12} distance={65}>
                <h2 className="section-heading">
                  Your trusted partner for all VC advisory needs
                </h2>
              </Reveal>

              <Reveal direction="right" delay={0.2} distance={55}>
                <p className="text-zinc-500 text-base leading-[30.4px]">
                  Delivering trusted VC consulting with expert advisors and dependable service for founders and investors at every stage.
                </p>
              </Reveal>

              {/* 2 Feature Boxes: Left box slides from LEFT, Right box slides from RIGHT */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <Reveal direction="left" delay={0.25} distance={45}>
                  <motion.div
                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    className="p-6 rounded-2xl bg-white border border-zinc-200/80 shadow-sm flex items-start gap-4 hover:shadow-md transition h-full"
                  >
                    <div className="w-16 h-16 rounded-xl bg-[#F8FAF7] flex items-center justify-center text-[#0E3A37] shrink-0 text-4xl">
                      <i className="flaticon-finance-channel" />
                    </div>
                    <div>
                      <h4 className="feature-title text-[#0B100D] mb-1">
                        Reliable Deal Delivery
                      </h4>
                      <p className="text-xs text-zinc-500 leading-relaxed">
                        Quality materials is essential for building strong
                      </p>
                    </div>
                  </motion.div>
                </Reveal>

                <Reveal direction="right" delay={0.3} distance={45}>
                  <motion.div
                    whileHover={{ y: -6, transition: { duration: 0.2 } }}
                    className="p-6 rounded-2xl bg-white border border-zinc-200/80 shadow-sm flex items-start gap-4 hover:shadow-md transition h-full"
                  >
                    <div className="w-16 h-16 rounded-xl bg-[#F8FAF7] flex items-center justify-center text-[#0E3A37] shrink-0 text-4xl">
                      <i className="flaticon-finance-metaverse" />
                    </div>
                    <div>
                      <h4 className="feature-title text-[#0B100D] mb-1">
                        Modern Solutions
                      </h4>
                      <p className="text-xs text-zinc-500 leading-relaxed">
                        Quality materials is essential for building strong
                      </p>
                    </div>
                  </motion.div>
                </Reveal>
              </div>

              {/* Bottom Row: Button from UP, Phone Call from RIGHT */}
              <div className="pt-6 flex flex-wrap items-center gap-8">
                <Reveal direction="up" delay={0.35} distance={40}>
                  <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                    <Link
                      href="#about"
                      className="inline-flex items-center gap-3 pl-8 pr-3 py-3 rounded-full bg-[#C8F8A9] text-[#0B100D] font-bold text-sm hover:bg-[#0E3A37] hover:text-white transition duration-300 group shadow-md"
                    >
                      <span>More About Us</span>
                      <div className="w-10 h-10 rounded-full bg-[#0B100D] text-[#C8F8A9] group-hover:bg-[#C8F8A9] group-hover:text-[#0B100D] flex items-center justify-center transition">
                        <i className="flaticon-common-right-arrow text-base" />
                      </div>
                    </Link>
                  </motion.div>
                </Reveal>

                <Reveal direction="right" delay={0.4} distance={40}>
                  <div className="flex items-center gap-4">
                    <Pulse scaleTo={1.12} duration={2}>
                      <motion.div
                        whileHover={{ scale: 1.15, rotate: 8 }}
                        className="w-14 h-14 rounded-full bg-[#0E3A37] text-[#C8F8A9] flex items-center justify-center shadow-md cursor-pointer"
                      >
                        <i className="flaticon-common-phone-call text-2xl" />
                      </motion.div>
                    </Pulse>
                    <div>
                      <p className="text-xs text-zinc-500 font-bold uppercase tracking-wider">
                        Call to Any Question
                      </p>
                      <a
                        href="tel:+8801998900100"
                        className="text-base font-bold text-[#0B100D] hover:text-[#0E3A37] transition"
                      >
                        +880 1998-900100
                      </a>
                    </div>
                  </div>
                </Reveal>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
