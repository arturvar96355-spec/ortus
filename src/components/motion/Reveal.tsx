"use client";

import * as m from "motion/react-m";
import { useReduce } from "@/lib/useReduce";
import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
  as?: "div" | "li" | "section";
}

/** Появление при входе во вьюпорт: opacity + сдвиг + лёгкий blur. Один раз. */
export function Reveal({ children, delay = 0, className, y = 32, as = "div" }: RevealProps) {
  const reduce = useReduce();
  const Tag = m[as];
  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
