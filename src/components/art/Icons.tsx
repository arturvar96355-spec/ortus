import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 48 48", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ToothIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><path d="M14 8c-5 0-8 5-7 11 1 5 3 7 4 13 .5 4 2 8 4.5 8s2.5-6 3.5-10c.5-2 1.5-3 2.5-3s2 1 2.5 3c1 4 1 10 3.5 10s4-4 4.5-8c1-6 3-8 4-13 1-6-2-11-7-11-3 0-4 1.5-7 1.5S17 8 14 8z" /></svg>
);
export const ImplantIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><path d="M13 5h22c1 0 2 1 2 2v6c0 2-2 4-4 4H15c-2 0-4-2-4-4V7c0-1 1-2 2-2zM16 21h16M17 26h14M18.5 31h11M20 36h8l-2 7h-4z" /></svg>
);
export const BracesIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><path d="M4 22c0-8 6-14 20-14s20 6 20 14M4 22h40M4 22c0 8 6 16 20 16s20-8 20-16M14 18v8M24 18v8M34 18v8M8 22h32" /></svg>
);
export const MicroscopeIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><path d="M18 5l6 4-5 9-6-4zM21 17c6 2 10 7 10 13M10 41h28M15 41c0-5 4-9 10-9M31 30a7 7 0 01-7 7" /></svg>
);
export const KidsIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><circle cx="24" cy="24" r="17" /><path d="M16 28c2 4 5 6 8 6s6-2 8-6M18 19h.01M30 19h.01" /></svg>
);
export const SparkleIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><path d="M22 5l3.5 11.5L37 20l-11.5 3.5L22 35l-3.5-11.5L7 20l11.5-3.5zM38 30l1.5 4.5L44 36l-4.5 1.5L38 42l-1.5-4.5L32 36l4.5-1.5z" /></svg>
);
export const HygieneIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><path d="M24 6c6 8 11 14 11 21a11 11 0 01-22 0c0-7 5-13 11-21zM19 28a5 5 0 005 5" /></svg>
);
export const PainIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><path d="M14 8c-5 0-8 5-7 11 1 5 3 7 4 13 .5 4 2 8 4.5 8s2.5-6 3.5-10c.5-2 1.5-3 2.5-3s2 1 2.5 3c1 4 1 10 3.5 10s4-4 4.5-8c1-6 3-8 4-13 1-6-2-11-7-11-3 0-4 1.5-7 1.5S17 8 14 8zM38 4l-4 6h5l-4 6" /></svg>
);
export const MissingIcon = (p: P) => (
  <svg {...base} {...p} aria-hidden><path strokeDasharray="3 4" d="M14 8c-5 0-8 5-7 11 1 5 3 7 4 13 .5 4 2 8 4.5 8s2.5-6 3.5-10c.5-2 1.5-3 2.5-3s2 1 2.5 3c1 4 1 10 3.5 10s4-4 4.5-8c1-6 3-8 4-13 1-6-2-11-7-11-3 0-4 1.5-7 1.5S17 8 14 8z" /><path d="M24 17v12M18 23h12" /></svg>
);

export const serviceIcons = { implant: ImplantIcon, braces: BracesIcon, micro: MicroscopeIcon, kids: KidsIcon, sparkle: SparkleIcon, hygiene: HygieneIcon } as const;
export const triageIcons = { "tooth-missing": MissingIcon, pain: PainIcon, braces: BracesIcon, kid: KidsIcon, smile: SparkleIcon, calm: KidsIcon, clean: HygieneIcon } as const;
