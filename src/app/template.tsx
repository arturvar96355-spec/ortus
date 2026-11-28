"use client";

import * as m from "motion/react-m";

/** Мягкий переход между страницами. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <m.div initial={{ y: 12 }} animate={{ y: 0 }} transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </m.div>
  );
}
