"use client";

import { useSyncExternalStore } from "react";

const Q = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void) {
  const mq = window.matchMedia(Q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** true, если пользователь просит меньше движения. На сервере — false. */
export function useReduce(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(Q).matches,
    () => false,
  );
}
