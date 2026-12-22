"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem, Float } from "@/components/animations";

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: "Esther Howard",
      role: "Business Owner",
      image: "/images/testi1.png",
      quote: "VenturEdge guided us through our Series A with expertise and professionalism. Their deal structuring advice saved us from costly mistakes"
    },
    {
      id: 2,
      name: "Carol Danvers",
      role: "Team Manager",
      image: "/images/testi3.png",
      quote: "VenturEdge guided us through our Series A with expertise and professionalism. Their deal structuring advice saved us from costly mistakes"
    }
  ];

  return (
    <section id="testimonials" className="relative bg-white pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Giant Rounded Box Wrapper */}
        <div id="testi-card" className="bg-[#F8FAF7] rounded-3xl md:rounded-[48px] pt-12 md:pt-16 pb-12 md:pb-16 px-6 sm:px-10 md:px-14 border border-zinc-200/80 relative overflow-hidden">
          
          {/* Top Row: Heading on Left & Map with Avatars on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10 relative">
            
            {/* Left: Subtitle Pill & Heading with Watermark */}
            <div className="lg:col-span-6 relative z-10 space-y-4">
              <Reveal direction="down" delay={0.05} distance={35}>
                <div>
                  <span className="ventiq-badge">
                    Testimonials
                  </span>
                </div>
              </Reveal>

              {/* Watermark W behind Title */}
              <div className="relative">
                <span className="absolute -top-12 -left-2 text-[140px] font-black text-black/[0.03] select-none pointer-events-none">
                  W
                </span>
                <Reveal direction="left" delay={0.15} distance={65}>
                  <h2 className="section-heading relative z-10 max-w-lg">
                    What Our Clients Say About Ventiq
                  </h2>
                </Reveal>
              </div>
            </div>

            {/* Right: World Map with 4 Pinned Avatars */}
            <div className="lg:col-span-6 relative h-[220px] hidden md:block">
              <Reveal direction="right" delay={0.2} distance={50} className="w-full h-full relative">
                <div className="absolute inset-0">
                  <Image
                    src="/images/map5.png"
                    alt="Global network map"
                    fill
                    className="object-contain object-right opacity-60"
                  />
                </div>

                {/* Pin 1: Top Center */}
                <div className="absolute top-2 left-1/3">
                  <Float duration={3.5} yOffset={4}>
                    <motion.div whileHover={{ scale: 1.2 }} className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg bg-zinc-200 cursor-pointer">
                      <Image src="/images/testi1.png" alt="Avatar" width={48} height={48} className="w-full h-full object-cover" />
                    </motion.div>
                  </Float>
                </div>

                {/* Pin 2: Middle Left */}
                <div className="absolute top-16 left-1/8">
                  <Float duration={4.2} yOffset={5}>
                    <motion.div whileHover={{ scale: 1.2 }} className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-lg bg-zinc-200 cursor-pointer">
                      <Image src="/images/testi2.jpg" alt="Avatar" width={56} height={56} className="w-full h-full object-cover" />
                    </motion.div>
                  </Float>
                </div>

                {/* Pin 3: Middle Right */}
                <div className="absolute top-20 right-1/4">
                  <Float duration={3.8} yOffset={4}>
                    <motion.div whileHover={{ scale: 1.2 }} className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shadow-lg bg-zinc-200 cursor-pointer">
                      <Image src="/images/testi3.png" alt="Avatar" width={44} height={44} className="w-full h-full object-cover" />
                    </motion.div>
                  </Float>
                </div>

                {/* Pin 4: Far Right */}
                <div className="absolute top-16 right-4">
                  <Float duration={4.5} yOffset={6}>
                    <motion.div whileHover={{ scale: 1.2 }} className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-lg bg-zinc-200 cursor-pointer">
                      <Image src="/images/testi2.jpg" alt="Avatar" width={48} height={48} className="w-full h-full object-cover" />
                    </motion.div>
                  </Float>
                </div>
              </Reveal>
            </div>

          </div>

          {/* Testimonial Cards Grid with Stagger */}
          <StaggerContainer staggerDelay={0.15} className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10 mb-8">
            {testimonials.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <motion.div
                  whileHover={{ y: -6, transition: { duration: 0.25 } }}
                  className="rounded-3xl overflow-hidden border border-zinc-200/90 shadow-sm hover:shadow-xl flex flex-col sm:flex-row bg-white h-full transition-shadow duration-300"
                >
                  {/* Left Teal Block with Avatar, Name, Role */}
                  <div className="sm:w-[220px] bg-[#0E3A37] p-8 flex flex-col items-center justify-center text-center shrink-0 relative overflow-hidden">
                    <div className="relative w-20 h-20 rounded-full p-1 border-2 border-dashed border-[#C8F8A9] mb-4">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={80}
                        height={80}
                        className="w-full h-full rounded-full object-cover"
                      />
                    </div>

                    <h4 className="text-[19.2px] font-medium text-white mb-1 leading-[26.88px]">
                      {item.name}
                    </h4>
                    <p className="text-xs text-zinc-300 font-normal leading-relaxed capitalize">
                      {item.role}
                    </p>
                  </div>

                  {/* Right White Content Block with text slide */}
                  <div className="p-8 sm:p-10 flex flex-col justify-between relative flex-1 pt-16">
                    {/* Lime green top quotation tab */}
                    <div className="absolute top-0 left-6 w-[67px] h-[67px] bg-[#C8F8A9] rounded-b-xl flex items-center justify-center text-[#0B3130] text-3xl shadow-sm">
                      <i className="icon flaticon-common-right-quote" />
                    </div>

                    {/* Review Text */}
                    <Reveal direction="right" distance={40}>
                      <p className="text-zinc-600 text-lg font-normal leading-[34.2px]">
                        {item.quote}
                      </p>
                    </Reveal>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* Pagination Dots */}
          <Reveal direction="up" delay={0.25} distance={30}>
            <div className="flex justify-center items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 cursor-pointer hover:bg-[#0E3A37] transition" />
              <span className="w-3 h-3 rounded-full bg-[#0E3A37] cursor-pointer" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 cursor-pointer hover:bg-[#0E3A37] transition" />
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 cursor-pointer hover:bg-[#0E3A37] transition" />
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
