"use client";

import dynamic from "next/dynamic";

const Skeleton = ({ h }: { h: number }) => <div style={{ minHeight: h }} className="animate-pulse rounded-[32px] bg-white/60" aria-hidden />;

/** Тяжёлые виджеты ниже первого экрана подгружаются отдельными чанками. */
export const LazyCalculator = dynamic(() => import("./ImplantCalculator").then((m) => m.ImplantCalculator), { ssr: false, loading: () => <Skeleton h={820} /> });
export const LazyPlan = dynamic(() => import("./PlanBuilder").then((m) => m.PlanBuilder), { ssr: false, loading: () => <Skeleton h={760} /> });
export const LazyBeforeAfter = dynamic(() => import("./BeforeAfter").then((m) => m.BeforeAfter), { ssr: false, loading: () => <Skeleton h={560} /> });
