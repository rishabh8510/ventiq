"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/animations";

export default function Blog() {
  const posts = [
    {
      id: 1,
      title: "Navigating Term Sheets: What Every Founder Must Know",
      date: "JULY 6, 2026",
      day: "06",
      month: "JUL",
      author: "SIMON",
      image: "/images/blog1-672x448.jpg"
    },
    {
      id: 2,
      title: "How to Optimize Your Cap Table Before Series",
      date: "JULY 6, 2026",
      day: "06",
      month: "JUL",
      author: "SIMON",
      image: "/images/blog2-672x448.jpg"
    },
    {
      id: 3,
      title: "Understanding IRR and MOIC:Key VC Performance",
      date: "JULY 6, 2026",
      day: "06",
      month: "JUL",
      author: "SIMON",
      image: "/images/blog3-672x448.jpg"
    }
  ];

  return (
    <section id="blog" className="relative bg-white pt-12 md:pt-16 pb-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <Reveal direction="down" delay={0.05} distance={35}>
            <div>
              <span className="ventiq-badge">
                News &amp; Blogs
              </span>
            </div>
          </Reveal>

          <Reveal direction="left" delay={0.15} distance={65}>
            <h2 className="section-heading">
              Insights from Our Venture Capital Blog
            </h2>
          </Reveal>
        </div>

        {/* 3 Cards Grid */}
        <StaggerContainer
          staggerDelay={0.15}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {posts.map((post) => (
            <StaggerItem key={post.id} className="h-full">
              <motion.article
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group rounded-3xl overflow-hidden bg-[#F8FAF7] border border-zinc-200/80 hover:bg-white hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  {/* Image Container with Date Pill */}
                  <div className="relative overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={400}
                      height={240}
                      className="w-full h-[240px] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Floating Date Badge */}
                    <div className="absolute top-4 left-4 bg-[#C8F8A9] text-[#0B100D] px-3.5 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-wider shadow-md">
                      {post.day} {post.month}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-7 space-y-4">
                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs font-medium text-zinc-500">
                      <span className="flex items-center gap-1.5">
                        <i className="fa fa-calendar-alt text-[#0E3A37] text-sm" />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <i className="fa fa-user-circle text-[#0E3A37] text-sm" />
                        BY {post.author}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="card-title text-[#0B100D] group-hover:text-[#0E3A37] transition line-clamp-2">
                      <Link href="#blog">{post.title}</Link>
                    </h3>
                  </div>
                </div>

                {/* Bottom Link with Arrow */}
                <div className="px-7 pb-7 pt-2">
                  <Link
                    href="#blog"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0E3A37] group-hover:text-[#3B8B8A] transition"
                  >
                    <span>Read More</span>
                    <div className="w-7 h-7 rounded-full bg-white group-hover:bg-[#C8F8A9] flex items-center justify-center transition border border-zinc-200 group-hover:translate-x-1">
                      <i className="flaticon-common-arrow-right1 text-sm" />
                    </div>
                  </Link>
                </div>

              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>

      </div>
    </section>
  );
}
