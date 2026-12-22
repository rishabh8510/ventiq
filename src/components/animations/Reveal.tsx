"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

export type RevealDirection =
  | "up"
  | "down"
  | "left"
  | "right"
  | "from-left"
  | "from-right"
  | "fade"
  | "scale";

export interface RevealProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  distance?: number;
  className?: string;
  once?: boolean;
  amount?: number | "some" | "all";
}

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.7,
  distance = 55,
  className = "",
  once = false,
  amount = 0.15,
  ...props
}: RevealProps) {
  const getInitial = () => {
    const hDistance = Math.min(distance, 40);
    switch (direction) {
      case "up":
        return { opacity: 0, y: distance, scale: 0.98 };
      case "down":
        return { opacity: 0, y: -distance, scale: 0.98 };
      case "left":
      case "from-left":
        return { opacity: 0, x: -hDistance, scale: 0.98 };
      case "right":
      case "from-right":
        return { opacity: 0, x: hDistance, scale: 0.98 };
      case "scale":
        return { opacity: 0, scale: 0.88 };
      case "fade":
      default:
        return { opacity: 0 };
    }
  };

  const getAnimate = () => {
    switch (direction) {
      case "up":
      case "down":
        return { opacity: 1, y: 0, scale: 1 };
      case "left":
      case "from-left":
      case "right":
      case "from-right":
        return { opacity: 1, x: 0, scale: 1 };
      case "scale":
        return { opacity: 1, scale: 1 };
      case "fade":
      default:
        return { opacity: 1 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={getAnimate()}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Smooth snappy curve for clearly visible entrance
      }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export default Reveal;
