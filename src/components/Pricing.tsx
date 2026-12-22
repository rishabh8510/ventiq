"use client";

import React, { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Reveal } from "@/components/animations";

export default function Pricing() {
  const containerRef = useRef<HTMLDivElement>(null);
  const card0Ref = useRef<HTMLDivElement>(null);
  const [cardHeight, setCardHeight] = useState(190);

  useEffect(() => {
    const update = () => {
      if (card0Ref.current) {
        setCardHeight(card0Ref.current.offsetHeight);
      }
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  const gap = 24;
  // Card 1 offset: tucked behind Card 0 with a 14px peek
  const offset1 = -(cardHeight + gap - 14);
  // Card 2 offset: tucked behind Card 1 with a 28px peek
  const offset2 = -((cardHeight + gap) * 2 - 28);

  // Card 0 subtle scale settling
  const scale0 = useTransform(smoothProgress, [0, 0.4], [1.02, 1]);

  // Card 1 unstacking from offset1 to 0
  const y1 = useTransform(smoothProgress, [0.1, 0.55], [offset1, 0]);
  const scale1 = useTransform(smoothProgress, [0.1, 0.55], [0.97, 1]);

  // Card 2 unstacking from offset2 to 0
  const y2 = useTransform(smoothProgress, [0.35, 0.85], [offset2, 0]);
  const scale2 = useTransform(smoothProgress, [0.35, 0.85], [0.94, 1]);

  const plans = [
    {
      id: "advisory",
      price: "39",
      name: "Advisory",
      features: [
        "Introductory Consultation",
        "Pitch Deck Feedback",
        "Funding Readiness Check",
        "VC Landscape Overview"
      ]
    },
    {
      id: "growth",
      price: "99",
      name: "Growth",
      features: [
        "Introductory Consultation",
        "Pitch Deck Feedback",
        "Funding Readiness Check",
        "VC Landscape Overview"
      ]
    },
    {
      id: "starter",
      price: "199",
      name: "Starter",
      features: [
        "Introductory Consultation",
        "Pitch Deck Feedback",
        "Funding Readiness Check",
        "VC Landscape Overview"
      ]
    }
  ];

  return (
    <section
      id="pricing"
      ref={containerRef}
      className="relative bg-white min-h-[190vh] overflow-x-clip"
    >
      <div className="sticky top-20 md:top-24 w-full py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Top Header Block: Badge -> Heading -> Paragraph */}
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <Reveal direction="down" delay={0.05} distance={35}>
              <div>
                <span className="ventiq-badge">
                  Pricing Table
                </span>
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.12} distance={65}>
              <h2 className="section-heading">
                Our VC Consulting Plans for Founder &amp; Investors
              </h2>
            </Reveal>

            <Reveal direction="right" delay={0.2} distance={55}>
              <p className="text-zinc-500 text-base leading-7 max-w-2xl mx-auto">
                We help founders and investors find the right advisory package to accelerate their fundraising
              </p>
            </Reveal>

            {/* Subtle Interactive Deck Indicator */}
            <div className="pt-1">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-100 text-zinc-600 text-xs font-semibold uppercase tracking-wider shadow-xs">
                <i className="fas fa-layer-group text-[#0E3A37]" />
                <span>Scroll down to expand card deck</span>
              </span>
            </div>
          </div>

          {/* Stacked-to-Spread Cards Deck */}
          <div className="max-w-4xl mx-auto space-y-6 relative pt-2">
            
            {/* Card 0: Advisory (Base Card in Front, z-30) */}
            <motion.div
              ref={card0Ref}
              style={{ scale: scale0, zIndex: 30 }}
              className="relative w-full"
            >
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group w-full rounded-2xl bg-[#F8FAF7] border border-zinc-200/90 p-6 sm:p-8 hover:bg-white hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md"
              >
                {/* Left: Shield Icon & Price */}
                <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
                  <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-[#C8F8A9] flex items-center justify-center shadow-sm transition group-hover:scale-105 duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 50 50" fill="none">
                      <path fillRule="evenodd" clipRule="evenodd" d="M25 46.875C30.223 46.875 34.407 43.107 37.899 39.584C40.985 36.467 43.75 32.222 43.75 25.548V11.724L25 4.6875L6.25 11.724V25.548C6.25 32.222 9.015 36.467 12.101 39.584C15.593 43.107 19.777 46.875 25 46.875ZM25 43.75C20.697 43.75 17.153 40.536 14.28 37.638C11.583 34.918 9.375 31.332 9.375 25.548V13.882L25 8.0235L40.625 13.882V25.548C40.625 31.332 38.417 34.918 35.72 37.638C32.847 40.536 29.303 43.75 25 43.75Z" fill="#0E3A37"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-[#0E3A37]">$</span>
                      <span className="text-4xl font-semibold text-[#0B100D] leading-9">{plans[0].price}</span>
                      <span className="text-lg font-medium text-zinc-500 uppercase tracking-wider ml-1.5">{plans[0].name}</span>
                    </div>
                  </div>
                </div>

                {/* Center: Bullets List in Single Column (One below the other) */}
                <div className="w-full md:w-auto">
                  <ul className="flex flex-col gap-y-2 text-sm sm:text-base text-zinc-600 font-normal leading-relaxed">
                    {plans[0].features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5">
                        <i className="icon fas fa-check text-sm text-[#595B62]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Button */}
                <div className="shrink-0 w-full md:w-auto text-right">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href="#contact"
                      className="inline-flex items-center justify-between gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#C8F8A9] hover:bg-[#0E3A37] hover:text-white text-[#0B100D] font-bold text-xs uppercase tracking-wider transition duration-300 group/btn shadow-sm w-full md:w-auto"
                    >
                      <span>Get Started</span>
                      <div className="w-10 h-10 rounded-full bg-[#0B100D] group-hover/btn:bg-[#C8F8A9] text-[#C8F8A9] group-hover/btn:text-[#0B100D] flex items-center justify-center transition group-hover/btn:translate-x-1">
                        <i className="flaticon-common-arrow-right1 text-base" />
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 1: Growth (Middle Card, z-20, slides down on scroll) */}
            <motion.div
              style={{ y: y1, scale: scale1, zIndex: 20 }}
              className="relative w-full"
            >
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group w-full rounded-2xl bg-[#F8FAF7] border border-zinc-200/90 p-6 sm:p-8 hover:bg-white hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md"
              >
                {/* Left: Shield Icon & Price */}
                <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
                  <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-[#C8F8A9] flex items-center justify-center shadow-sm transition group-hover:scale-105 duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 50 50" fill="none">
                      <path fillRule="evenodd" clipRule="evenodd" d="M25 46.875C30.223 46.875 34.407 43.107 37.899 39.584C40.985 36.467 43.75 32.222 43.75 25.548V11.724L25 4.6875L6.25 11.724V25.548C6.25 32.222 9.015 36.467 12.101 39.584C15.593 43.107 19.777 46.875 25 46.875ZM25 43.75C20.697 43.75 17.153 40.536 14.28 37.638C11.583 34.918 9.375 31.332 9.375 25.548V13.882L25 8.0235L40.625 13.882V25.548C40.625 31.332 38.417 34.918 35.72 37.638C32.847 40.536 29.303 43.75 25 43.75Z" fill="#0E3A37"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-[#0E3A37]">$</span>
                      <span className="text-4xl font-semibold text-[#0B100D] leading-9">{plans[1].price}</span>
                      <span className="text-lg font-medium text-zinc-500 uppercase tracking-wider ml-1.5">{plans[1].name}</span>
                    </div>
                  </div>
                </div>

                {/* Center: Bullets List in Single Column (One below the other) */}
                <div className="w-full md:w-auto">
                  <ul className="flex flex-col gap-y-2 text-sm sm:text-base text-zinc-600 font-normal leading-relaxed">
                    {plans[1].features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5">
                        <i className="icon fas fa-check text-sm text-[#595B62]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Button */}
                <div className="shrink-0 w-full md:w-auto text-right">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href="#contact"
                      className="inline-flex items-center justify-between gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#C8F8A9] hover:bg-[#0E3A37] hover:text-white text-[#0B100D] font-bold text-xs uppercase tracking-wider transition duration-300 group/btn shadow-sm w-full md:w-auto"
                    >
                      <span>Get Started</span>
                      <div className="w-10 h-10 rounded-full bg-[#0B100D] group-hover/btn:bg-[#C8F8A9] text-[#C8F8A9] group-hover/btn:text-[#0B100D] flex items-center justify-center transition group-hover/btn:translate-x-1">
                        <i className="flaticon-common-arrow-right1 text-base" />
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Card 2: Starter (Bottom Card, z-10, slides down on scroll) */}
            <motion.div
              style={{ y: y2, scale: scale2, zIndex: 10 }}
              className="relative w-full"
            >
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group w-full rounded-2xl bg-[#F8FAF7] border border-zinc-200/90 p-6 sm:p-8 hover:bg-white hover:shadow-2xl transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 shadow-md"
              >
                {/* Left: Shield Icon & Price */}
                <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
                  <div className="w-14 h-14 rounded-2xl bg-white group-hover:bg-[#C8F8A9] flex items-center justify-center shadow-sm transition group-hover:scale-105 duration-300">
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 50 50" fill="none">
                      <path fillRule="evenodd" clipRule="evenodd" d="M25 46.875C30.223 46.875 34.407 43.107 37.899 39.584C40.985 36.467 43.75 32.222 43.75 25.548V11.724L25 4.6875L6.25 11.724V25.548C6.25 32.222 9.015 36.467 12.101 39.584C15.593 43.107 19.777 46.875 25 46.875ZM25 43.75C20.697 43.75 17.153 40.536 14.28 37.638C11.583 34.918 9.375 31.332 9.375 25.548V13.882L25 8.0235L40.625 13.882V25.548C40.625 31.332 38.417 34.918 35.72 37.638C32.847 40.536 29.303 43.75 25 43.75Z" fill="#0E3A37"/>
                    </svg>
                  </div>
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-[#0E3A37]">$</span>
                      <span className="text-4xl font-semibold text-[#0B100D] leading-9">{plans[2].price}</span>
                      <span className="text-lg font-medium text-zinc-500 uppercase tracking-wider ml-1.5">{plans[2].name}</span>
                    </div>
                  </div>
                </div>

                {/* Center: Bullets List in Single Column (One below the other) */}
                <div className="w-full md:w-auto">
                  <ul className="flex flex-col gap-y-2 text-sm sm:text-base text-zinc-600 font-normal leading-relaxed">
                    {plans[2].features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2.5">
                        <i className="icon fas fa-check text-sm text-[#595B62]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right: Button */}
                <div className="shrink-0 w-full md:w-auto text-right">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Link
                      href="#contact"
                      className="inline-flex items-center justify-between gap-3 pl-7 pr-2.5 py-2.5 rounded-full bg-[#C8F8A9] hover:bg-[#0E3A37] hover:text-white text-[#0B100D] font-bold text-xs uppercase tracking-wider transition duration-300 group/btn shadow-sm w-full md:w-auto"
                    >
                      <span>Get Started</span>
                      <div className="w-10 h-10 rounded-full bg-[#0B100D] group-hover/btn:bg-[#C8F8A9] text-[#C8F8A9] group-hover/btn:text-[#0B100D] flex items-center justify-center transition group-hover/btn:translate-x-1">
                        <i className="flaticon-common-arrow-right1 text-base" />
                      </div>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
