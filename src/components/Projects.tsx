"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animations";

export default function Projects() {
  const projectList = [
    {
      id: 1,
      title: "Fintech Scale-Up",
      category: "VC-Backed Scale-Up",
      image: "/images/project-vendiq1.jpg"
    },
    {
      id: 2,
      title: "Consumer Tech",
      category: "Seed Round",
      image: "/images/project-vendiq2.jpg"
    },
    {
      id: 3,
      title: "Orion Capital",
      category: "Series B Advisory",
      image: "/images/project-vendiq3.jpg"
    },
    {
      id: 4,
      title: "SaaS Series B",
      category: "Growth Equity Deal",
      image: "/images/bg3.jpg"
    }
  ];

  return (
    <section id="projects" className="relative bg-white pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header with Directional Reveal */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <Reveal direction="down" delay={0.05} distance={35}>
            <div>
              <span className="ventiq-badge">
                Case Studies
              </span>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.15} distance={65}>
            <h2 className="section-heading">
              Real Results for Portfolio Companies
            </h2>
          </Reveal>
        </div>

        {/* 4 Cards Grid with Reduced Height & Directional Inner Animations */}
        <StaggerContainer
          staggerDelay={0.15}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {projectList.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <StaggerItem key={item.id} className="h-full">
                <motion.div
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="group relative rounded-2xl overflow-hidden h-[390px] md:h-[400px] shadow-md hover:shadow-2xl transition-all duration-500 bg-[#0E3A37] flex flex-col justify-end p-6 border border-zinc-200/40"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

                  {/* Inner Card Content with Up, Down, Left, Right Directional Animations */}
                  <div className="relative z-10 space-y-3">
                    <div>
                      {/* Category Badge: Drops from DOWN (top) */}
                      <Reveal direction="down" delay={0.1} distance={25}>
                        <span className="text-xs font-semibold text-[#C8F8A9] uppercase tracking-wider block">
                          {item.category}
                        </span>
                      </Reveal>

                      {/* Title: Slides from LEFT (odd) or RIGHT (even) */}
                      <Reveal
                        direction={isEven ? "left" : "right"}
                        delay={0.18}
                        distance={40}
                      >
                        <h3 className="text-xl sm:text-2xl font-bold text-white mt-1 group-hover:text-[#C8F8A9] transition">
                          {item.title}
                        </h3>
                      </Reveal>
                    </div>

                    {/* Button: Slides from UP (bottom) */}
                    <Reveal direction="up" delay={0.25} distance={30}>
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Link
                          href="#projects"
                          className="inline-flex items-center justify-between w-full px-5 py-3 rounded-full bg-[#C8F8A9] hover:bg-white text-[#0B100D] font-bold text-xs transition duration-300 shadow-sm"
                        >
                          <span>View Full Study</span>
                          <div className="w-6 h-6 rounded-full bg-[#0B100D] text-[#C8F8A9] flex items-center justify-center group-hover:translate-x-1 transition-transform">
                            <i className="flaticon-common-arrow-right1 text-[9px]" />
                          </div>
                        </Link>
                      </motion.div>
                    </Reveal>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

      </div>
    </section>
  );
}
