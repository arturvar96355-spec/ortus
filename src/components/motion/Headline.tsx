"use client";

import * as m from "motion/react-m";
import { Fragment } from "react";
import { useReduce } from "@/lib/useReduce";
import { tp } from "@/lib/typograph";

interface Props {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  accent?: string[];
  delay?: number;
}

const WORD = "inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom";

/** Заголовок появляется по словам из-под маски (stagger 50 мс). Текст всегда в DOM. */
export function Headline({ text, as = "h2", className = "", accent = [], delay = 0 }: Props) {
  const reduce = useReduce();
  const Tag = m[as];
  const tokens = tp(text).split(" ").filter(Boolean); // неразрывные пробелы остаются внутри токена
  const strip = (x: string) => x.replace(/[.,!?:«»]/g, "");
  const isAccent = (w: string) => accent.some((a) => strip(w).startsWith(strip(a)));
  return (
    <Tag
      className={className}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      aria-label={text}
    >
      <span aria-hidden>
        {tokens.map((w, i) => (
          <Fragment key={i}>
            <span className={WORD}>
              <m.span
                className={`inline-block ${isAccent(w) ? "text-brand" : ""}`}
                variants={{ hidden: { y: "112%" }, show: { y: 0 } }}
                transition={{ duration: 0.9, delay: delay + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                {w}
              </m.span>
            </span>
            {i < tokens.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
