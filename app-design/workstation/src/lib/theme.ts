import { createTheme, type MantineColorsTuple } from "@mantine/core";

const clinicalTeal: MantineColorsTuple = [
  "#eafaf5",
  "#d4f3e8",
  "#a8e6cf",
  "#79d8b4",
  "#52cd9d",
  "#3bc68f",
  "#2dc287",
  "#1ea974",
  "#0c9665",
  "#008154",
];

const trustBlue: MantineColorsTuple = [
  "#eef4fb",
  "#d8e5f1",
  "#aec7e2",
  "#82a8d3",
  "#5d8ec6",
  "#467dbe",
  "#3974bb",
  "#2962a4",
  "#205893",
  "#114c83",
];

export const theme = createTheme({
  primaryColor: "clinical",
  primaryShade: { light: 6, dark: 5 },
  colors: {
    clinical: clinicalTeal,
    trust: trustBlue,
  },
  defaultRadius: "md",
  fontFamily:
    'var(--font-geist-sans), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  fontFamilyMonospace:
    'var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  headings: {
    fontWeight: "600",
    sizes: {
      h1: { fontSize: "1.75rem", lineHeight: "1.2" },
      h2: { fontSize: "1.375rem", lineHeight: "1.3" },
      h3: { fontSize: "1.125rem", lineHeight: "1.4" },
    },
  },
  spacing: {
    xs: "8px",
    sm: "12px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },
  components: {
    Card: {
      defaultProps: {
        withBorder: true,
        shadow: "xs",
        padding: "lg",
        radius: "lg",
      },
    },
    Paper: {
      defaultProps: { withBorder: true, radius: "lg" },
    },
    Badge: {
      defaultProps: { radius: "sm", size: "sm" },
    },
    Button: {
      defaultProps: { radius: "md", size: "sm" },
    },
    Anchor: {
      defaultProps: { c: "clinical.7" },
    },
    Title: {
      defaultProps: {},
      styles: { root: { letterSpacing: "-0.01em" } },
    },
    ThemeIcon: {
      defaultProps: { radius: "md" },
    },
    Tooltip: {
      defaultProps: { radius: "sm", openDelay: 300 },
    },
  },
});
