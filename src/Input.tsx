import type { InputHTMLAttributes, CSSProperties } from "react";
import { tokens } from "./tokens.js";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  invalid?: boolean;
}

export function Input({ label, invalid, style, id, ...rest }: InputProps) {
  const field: CSSProperties = {
    fontFamily: tokens.font.family,
    fontSize: tokens.font.size.md,
    padding: "9px 12px",
    borderRadius: tokens.radius.md,
    border: `1px solid ${invalid ? tokens.color.danger : tokens.color.border}`,
    color: tokens.color.text,
    width: "100%",
    boxSizing: "border-box",
    ...style,
  };

  const wrapper: CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: tokens.space.xs,
  };

  const labelStyle: CSSProperties = {
    fontFamily: tokens.font.family,
    fontSize: tokens.font.size.sm,
    color: tokens.color.textMuted,
  };

  return (
    <label style={wrapper} htmlFor={id}>
      {label && <span style={labelStyle}>{label}</span>}
      <input id={id} style={field} aria-invalid={invalid} {...rest} />
    </label>
  );
}
