"use client";

import React from "react";
import { motion } from "framer-motion";
import siteData from "@/data/siteData.json";
import { FeatureGridItem } from "@/types/site";
import { StaggerContainer, StaggerItem, Pulse } from "@/components/animations";

const iconMap: Record<string, string> = {
  "pie-chart": "flaticon-finance-pie-chart",
  "shape": "flaticon-finance-shape-design-1",
  "credit-card": "flaticon-finance-credit-card",
  "metaverse": "flaticon-finance-metaverse",
};

export default function FeaturesGrid() {
  const items: FeatureGridItem[] = siteData.featuresGrid || [
    {
      id: 1,
      title: "VC Fund Advisory",
      description: "Comprehensive venture capital advisory for founders",
      icon: "pie-chart"
    },
    {
      id: 2,
      title: "Deal Management",
      description: "Comprehensive venture capital advisory for founders",
      icon: "shape"
    },
    {
      id: 3,
      title: "Diligence Services",
      description: "Comprehensive venture capital advisory for founders",
      icon: "credit-card"
    },
    {
      id: 4,
      title: "Investor Relations",
      description: "Comprehensive venture capital advisory for founders",
      icon: "metaverse"
    }
  ];

  return (
    <section className="relative bg-white pt-2 pb-12 md:pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer
          staggerDelay={0.14}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {items.map((item, idx) => (
            <StaggerItem key={item.id} className="h-full">
              <motion.div
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
                className="bg-[#F2F5F1] rounded-[10px] p-[30px_30px_20px] hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-zinc-200/80 group h-full flex flex-col"
              >
                {/* Top Circular Lime Icon with Infinite Pulse */}
                <Pulse scaleTo={1.08} duration={2.5 + idx * 0.25} className="w-fit mb-[25px]">
                  <div className="w-[65px] h-[65px] rounded-full bg-[#C8F8A9] flex items-center justify-center text-[#0E3A37] shadow-sm group-hover:scale-105 transition-transform duration-300 text-4xl">
                    <i className={iconMap[item.icon] || "flaticon-finance-pie-chart"} />
                  </div>
                </Pulse>

                {/* Title & Description */}
                <h4 className="text-2xl font-bold text-[#0B3130] mb-3 leading-snug group-hover:text-[#0E3A37] transition-colors">
                  {item.title}
                </h4>
                <p className="text-base text-zinc-500 leading-relaxed font-normal flex-1">
                  {item.description}
                </p>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
