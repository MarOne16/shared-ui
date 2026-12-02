import type { CSSProperties, ReactNode } from "react";
import { tokens } from "./tokens.js";

type Tone = "neutral" | "success" | "danger" | "warning";

export interface BadgeProps {
  tone?: Tone;
  children: ReactNode;
}

const toneColor: Record<Tone, string> = {
  neutral: tokens.color.textMuted,
  success: tokens.color.success,
  danger: tokens.color.danger,
  warning: tokens.color.warning,
};

export function Badge({ tone = "neutral", children }: BadgeProps) {
  const style: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    fontFamily: tokens.font.family,
    fontSize: tokens.font.size.sm,
    fontWeight: tokens.font.weight.medium,
    color: toneColor[tone],
    border: `1px solid ${toneColor[tone]}`,
    borderRadius: tokens.radius.pill,
    padding: "2px 10px",
    lineHeight: 1.6,
  };
  return <span style={style}>{children}</span>;
}
