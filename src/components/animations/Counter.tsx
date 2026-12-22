"use client";

import React, { useEffect, useRef } from "react";
import { useInView, animate } from "framer-motion";

export interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function Counter({
  value,
  prefix = "",
  suffix = "",
  duration = 1.8,
  className = "",
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!isInView) {
      node.textContent = `${prefix}0${suffix}`;
      return;
    }

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate(current) {
        node.textContent = `${prefix}${Math.floor(current)}${suffix}`;
      },
      onComplete() {
        node.textContent = `${prefix}${value}${suffix}`;
      },
    });

    return () => controls.stop();
  }, [isInView, value, prefix, suffix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}

export default Counter;
