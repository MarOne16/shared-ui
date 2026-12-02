import type { CSSProperties, ReactNode } from "react";
import { tokens } from "./tokens.js";

type Gap = keyof typeof tokens.space;

export interface StackProps {
  direction?: "row" | "column";
  gap?: Gap;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  children: ReactNode;
  style?: CSSProperties;
}

export function Stack({
  direction = "column",
  gap = "md",
  align,
  justify,
  children,
  style,
}: StackProps) {
  const base: CSSProperties = {
    display: "flex",
    flexDirection: direction,
    gap: tokens.space[gap],
    alignItems: align,
    justifyContent: justify,
    ...style,
  };
  return <div style={base}>{children}</div>;
}
