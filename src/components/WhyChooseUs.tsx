"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, Pulse } from "@/components/animations";

export default function WhyChooseUs() {
  const featureList = [
    {
      title: "Hassle-Free Fundraising",
      iconClass: "flaticon-finance-pie-chart",
      desc: "We handle every aspect of your fundraising journey, from investor targeting to term sheet negotiation and deal closing."
    },
    {
      title: "Fund Management Expertise",
      iconClass: "flaticon-finance-abstract-shape",
      desc: "We handle every aspect of your fundraising journey, from investor targeting to term sheet negotiation and deal closing."
    },
    {
      title: "No Hidden Fees",
      iconClass: "flaticon-finance-shape-design-1",
      desc: "We handle every aspect of your fundraising journey, from investor targeting to term sheet negotiation and deal closing."
    },
    {
      title: "Expert Team Members",
      iconClass: "flaticon-finance-metaverse",
      desc: "We handle every aspect of your fundraising journey, from investor targeting to term sheet negotiation and deal closing."
    }
  ];

  return (
    <section className="relative bg-white pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Giant Dark Rounded Box Wrapper */}
        <div className="bg-[#0B2523] rounded-3xl md:rounded-[48px] py-10 md:py-16 px-5 sm:px-8 md:px-14 border border-white/10 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Column: Portrait Businessman (5 cols) - Slides from LEFT */}
            <div className="lg:col-span-5 relative flex items-end justify-center">
              <Reveal direction="left" duration={0.8} distance={60} className="w-full max-w-md">
                <div className="w-full rounded-3xl overflow-hidden bg-[#163D39] shadow-2xl group">
                  <Image
                    src="/images/men2.png"
                    alt="Ventiq Managing Partner"
                    width={450}
                    height={480}
                    className="w-full h-[480px] object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </Reveal>
            </div>

            {/* Right Column: Title & 4 Features (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              <Reveal direction="down" delay={0.05} distance={35}>
                <div>
                  <span className="ventiq-badge-dark">
                    Why Choose Us
                  </span>
                </div>
              </Reveal>

              <Reveal direction="left" delay={0.15} distance={65}>
                <h2 className="section-heading !text-white text-white">
                  Strategic Partner for Venture Capital Success
                </h2>
              </Reveal>

              {/* 2x2 Feature Cards Grid: Even from LEFT, Odd from RIGHT */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
                {featureList.map((item, idx) => {
                  const isEven = idx % 2 === 0;
                  return (
                    <Reveal
                      key={idx}
                      direction={isEven ? "left" : "right"}
                      delay={0.2 + idx * 0.1}
                      distance={50}
                    >
                      <motion.div
                        whileHover={{ x: 6, transition: { duration: 0.2 } }}
                        className="flex items-start gap-4 group"
                      >
                        <Pulse scaleTo={1.08} duration={2.6 + idx * 0.3} className="shrink-0 mt-1">
                          <div className="w-[65px] h-[65px] rounded-full border border-white/20 bg-white/5 group-hover:bg-[#C8F8A9] group-hover:border-[#C8F8A9] flex items-center justify-center text-[#C8F8A9] group-hover:text-[#0B100D] text-4xl transition-all duration-300 shadow-sm group-hover:scale-105">
                            <i className={item.iconClass} />
                          </div>
                        </Pulse>
                        <div className="space-y-1">
                          <h4 className="text-lg font-bold text-white group-hover:text-[#C8F8A9] transition">
                            {item.title}
                          </h4>
                          <p className="text-xs text-[#A3B8B5] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </motion.div>
                    </Reveal>
                  );
                })}
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
