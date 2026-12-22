"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

export interface PulseProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  scaleTo?: number;
  duration?: number;
  className?: string;
}

export function Pulse({
  children,
  scaleTo = 1.06,
  duration = 2.4,
  className = "",
  ...props
}: PulseProps) {
  return (
    <motion.div
      animate={{
        scale: [1, scaleTo, 1],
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

export default Pulse;
