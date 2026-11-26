import { formatRub } from "@/content/prices";
import { Ph } from "./Txt";

/** Цена «от». null → видимая заглушка. */
export function Price({ from, prefix = true }: { from: number | null; prefix?: boolean }) {
  if (from == null) return <span className="whitespace-nowrap"><Ph>{prefix ? "[от … ₽]" : "[… ₽]"}</Ph></span>;
  return <span className="tnum">{prefix ? "от " : ""}{formatRub(from)}</span>;
}
