"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useReduce } from "@/lib/useReduce";

interface Props { to: number; decimals?: number; duration?: number; className?: string; suffix?: string; startOnMount?: boolean }

export function CountUp({ to, decimals = 0, duration = 1.8, className, suffix = "", startOnMount = false }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const reduce = useReduce();
  const [v, setV] = useState(0);
  const go = startOnMount || inView;

  useEffect(() => {
    if (!go || reduce) return;
    const c = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [go, reduce, to, duration]);

  const val = reduce ? to : v;
  return (
    <span ref={ref} className={`tnum ${className ?? ""}`}>
      {val.toFixed(decimals).replace(".", ",")}
      {suffix}
    </span>
  );
}
