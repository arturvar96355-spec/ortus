import { Fragment } from "react";
import { tp } from "@/lib/typograph";

/** Текст из /content: типографика + [заглушки] в видимых пунктирных рамках. */
export function Txt({ children }: { children: string }) {
  const parts = children.split(/(\[[^\]]+\])/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("[") && p.endsWith("]") ? (
          <span key={i} className="ph" title="Данные от клиента">{p.replace(/ /g, " ")}</span>
        ) : (
          <Fragment key={i}>{tp(p)}</Fragment>
        ),
      )}
    </>
  );
}

export function Ph({ children }: { children: string }) {
  return <span className="ph" title="Данные от клиента">{children}</span>;
}
