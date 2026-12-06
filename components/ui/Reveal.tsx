"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/** Shared fade-in-up variants — reused by any component that staggers children. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

/**
 * Wraps content in a fade-in-up animation that plays once
 * when the element scrolls into view.
 */
export default function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
