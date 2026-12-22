"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

export interface FloatProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  duration?: number;
  yOffset?: number;
  className?: string;
}

export function Float({
  children,
  duration = 3.5,
  yOffset = 10,
  className = "",
  ...props
}: FloatProps) {
  return (
    <motion.div
      animate={{
        y: [-yOffset, yOffset, -yOffset],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default Float;
