"use client";

import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { transition } from "./motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={transition}>{children}</MotionConfig>;
}

export function Reveal({ children, className = "", index = 0 }: {
  children: ReactNode;
  className?: string;
  index?: number;
}) {
  return (
    <motion.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ ...transition, delay: index * 0.06 }}
    >
      {children}
    </motion.div>
  );
}

export function AccentLine() {
  return <motion.span aria-hidden className="accent-line" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} />;
}

export function SummaryCard({ children }: { children: ReactNode }) {
  return (
    <motion.aside aria-label="Kulüp bilgileri" className="summary" initial={{ y: 12 }} animate={{ y: 0 }}>
      {children}
    </motion.aside>
  );
}
