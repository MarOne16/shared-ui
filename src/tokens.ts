export const tokens = {
  color: {
    brand: "#2563eb",
    brandHover: "#1d4ed8",
    text: "#0f172a",
    textMuted: "#475569",
    surface: "#ffffff",
    border: "#cbd5e1",
    success: "#16a34a",
    danger: "#dc2626",
    warning: "#d97706",
  },
  radius: {
    sm: 6,
    md: 8,
    lg: 12,
    pill: 999,
  },
  space: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
  },
  font: {
    family: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    size: { sm: 13, md: 14, lg: 16 },
    weight: { regular: 400, medium: 500, bold: 700 },
  },
} as const;

export type Tokens = typeof tokens;
