import type { ButtonHTMLAttributes, CSSProperties } from "react";
import { tokens } from "./tokens.js";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

const padding: Record<Size, string> = {
  sm: "6px 10px",
  md: "9px 14px",
  lg: "12px 18px",
};

const fontSize: Record<Size, number> = {
  sm: tokens.font.size.sm,
  md: tokens.font.size.md,
  lg: tokens.font.size.lg,
};

function variantStyle(variant: Variant): CSSProperties {
  switch (variant) {
    case "secondary":
      return {
        background: tokens.color.surface,
        color: tokens.color.text,
        border: `1px solid ${tokens.color.border}`,
      };
    case "ghost":
      return {
        background: "transparent",
        color: tokens.color.brand,
        border: "1px solid transparent",
      };
    default:
      return {
        background: tokens.color.brand,
        color: "#ffffff",
        border: "1px solid transparent",
      };
  }
}

export function Button({
  variant = "primary",
  size = "md",
  style,
  disabled,
  ...rest
}: ButtonProps) {
  const base: CSSProperties = {
    fontFamily: tokens.font.family,
    fontSize: fontSize[size],
    fontWeight: tokens.font.weight.medium,
    padding: padding[size],
    borderRadius: tokens.radius.md,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.6 : 1,
    transition: "background 120ms ease",
    ...variantStyle(variant),
    ...style,
  };
  return <button style={base} disabled={disabled} {...rest} />;
}
