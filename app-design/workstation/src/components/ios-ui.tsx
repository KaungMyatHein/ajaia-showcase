"use client";

import { type CSSProperties, type ReactNode } from "react";
import { IconChevronRight } from "@tabler/icons-react";

export const IOS = {
  blue: "#007AFF",
  green: "#34C759",
  orange: "#FF9500",
  red: "#FF3B30",
  yellow: "#FFCC00",
  purple: "#AF52DE",
  teal: "#5AC8FA",
  indigo: "#5856D6",
  pink: "#FF2D55",

  systemBg: "#FFFFFF",
  groupedBg: "#F2F2F7",
  groupedSecondary: "#FFFFFF",

  separator: "rgba(60,60,67,0.29)",
  opaqueSeparator: "#C6C6C8",

  label: "#000000",
  secondaryLabel: "rgba(60,60,67,0.6)",
  tertiaryLabel: "rgba(60,60,67,0.3)",

  fillQuaternary: "rgba(116,116,128,0.08)",
  fillTertiary: "rgba(118,118,128,0.12)",
};

export function IOSNavBar({
  title,
  leading,
  trailing,
}: {
  title: string;
  leading?: ReactNode;
  trailing?: ReactNode;
}) {
  return (
    <div
      style={{
        padding: "10px 16px",
        background: IOS.groupedBg,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: 44,
      }}
    >
      <div style={{ minWidth: 50 }}>{leading}</div>
      <div
        style={{
          fontSize: 17,
          fontWeight: 600,
          color: IOS.label,
          textAlign: "center",
          flex: 1,
        }}
      >
        {title}
      </div>
      <div style={{ minWidth: 50, textAlign: "right" }}>{trailing}</div>
    </div>
  );
}

export function IOSLargeTitle({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        fontSize: 34,
        fontWeight: 700,
        color: IOS.label,
        padding: "4px 16px 12px",
        background: IOS.groupedBg,
        letterSpacing: "-0.022em",
        lineHeight: 1.1,
      }}
    >
      {children}
    </div>
  );
}

export function IOSSection({
  header,
  footer,
  children,
}: {
  header?: string;
  footer?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div style={{ marginBottom: 22 }}>
      {header && (
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: IOS.secondaryLabel,
            textTransform: "uppercase",
            letterSpacing: "0.04em",
            padding: "0 32px 6px 32px",
          }}
        >
          {header}
        </div>
      )}
      <div
        style={{
          background: IOS.systemBg,
          marginInline: 16,
          borderRadius: 10,
          overflow: "hidden",
          boxShadow: "0 0 0 0.5px " + IOS.opaqueSeparator,
        }}
      >
        {children}
      </div>
      {footer && (
        <div
          style={{
            fontSize: 13,
            color: IOS.secondaryLabel,
            padding: "6px 32px 0 32px",
            lineHeight: 1.35,
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}

export function IOSCell({
  title,
  subtitle,
  value,
  trailing,
  leading,
  chevron,
  destructive,
  onClick,
  noBorder,
}: {
  title?: ReactNode;
  subtitle?: ReactNode;
  value?: ReactNode;
  trailing?: ReactNode;
  leading?: ReactNode;
  chevron?: boolean;
  destructive?: boolean;
  onClick?: () => void;
  noBorder?: boolean;
}) {
  const tappable = !!onClick;
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 16px",
        minHeight: 44,
        cursor: tappable ? "pointer" : undefined,
        borderBottom: noBorder ? undefined : `0.5px solid ${IOS.opaqueSeparator}`,
      }}
    >
      {leading && <div style={{ flexShrink: 0 }}>{leading}</div>}
      <div style={{ flex: 1, minWidth: 0 }}>
        {title && (
          <div
            style={{
              fontSize: 17,
              fontWeight: 400,
              color: destructive ? IOS.red : IOS.label,
              lineHeight: 1.2,
            }}
          >
            {title}
          </div>
        )}
        {subtitle && (
          <div
            style={{
              fontSize: 13,
              color: IOS.secondaryLabel,
              marginTop: 2,
              lineHeight: 1.3,
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
      {value && (
        <div
          style={{
            fontSize: 17,
            color: IOS.secondaryLabel,
            textAlign: "right",
          }}
        >
          {value}
        </div>
      )}
      {trailing}
      {chevron && (
        <IconChevronRight
          size={14}
          style={{ color: IOS.tertiaryLabel, flexShrink: 0 }}
          strokeWidth={2.5}
        />
      )}
    </div>
  );
}

export function IOSButton({
  children,
  variant = "filled",
  tint = IOS.blue,
  onClick,
  fullWidth = true,
  destructive,
  size = "lg",
  leading,
}: {
  children: ReactNode;
  variant?: "filled" | "tinted" | "plain" | "gray";
  tint?: string;
  onClick?: () => void;
  fullWidth?: boolean;
  destructive?: boolean;
  size?: "lg" | "md" | "sm";
  leading?: ReactNode;
}) {
  const color = destructive ? IOS.red : tint;
  const heights = { lg: 50, md: 40, sm: 32 };
  const h = heights[size];
  const fontSizes = { lg: 17, md: 15, sm: 14 };

  const baseStyle: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    height: h,
    borderRadius: 14,
    fontWeight: 600,
    fontSize: fontSizes[size],
    border: "none",
    cursor: "pointer",
    width: fullWidth ? "100%" : "auto",
    padding: "0 16px",
    transition: "opacity 120ms",
  };

  let style: CSSProperties;
  if (variant === "filled") {
    style = { ...baseStyle, background: color, color: "white" };
  } else if (variant === "tinted") {
    style = { ...baseStyle, background: hexA(color, 0.12), color };
  } else if (variant === "gray") {
    style = { ...baseStyle, background: IOS.fillTertiary, color: IOS.label };
  } else {
    style = { ...baseStyle, background: "transparent", color, padding: "0 8px" };
  }
  return (
    <button onClick={onClick} style={style}>
      {leading}
      {children}
    </button>
  );
}

export function IOSToggle({
  checked,
  onChange,
  tint = IOS.green,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  tint?: string;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      style={{
        width: 51,
        height: 31,
        borderRadius: 999,
        border: "none",
        background: checked ? tint : "#E9E9EA",
        position: "relative",
        cursor: "pointer",
        transition: "background-color 150ms",
        padding: 0,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 2,
          left: checked ? 22 : 2,
          width: 27,
          height: 27,
          background: "#FFFFFF",
          borderRadius: 999,
          boxShadow: "0 3px 8px rgba(0,0,0,0.15), 0 3px 1px rgba(0,0,0,0.06)",
          transition: "left 200ms cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      />
    </button>
  );
}

export function IOSSegmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        background: "rgba(120,120,128,0.12)",
        borderRadius: 9,
        padding: 2,
        gap: 2,
      }}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            style={{
              flex: 1,
              padding: "6px 10px",
              borderRadius: 7,
              border: "none",
              background: active ? "#FFFFFF" : "transparent",
              fontSize: 13,
              fontWeight: active ? 600 : 500,
              color: IOS.label,
              cursor: "pointer",
              boxShadow: active
                ? "0 3px 8px rgba(0,0,0,0.04), 0 3px 1px rgba(0,0,0,0.04)"
                : undefined,
              transition: "background 100ms",
            }}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function IOSChip({
  color = IOS.blue,
  bg,
  leading,
  children,
}: {
  color?: string;
  bg?: string;
  leading?: ReactNode;
  children: ReactNode;
}) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "3px 8px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 600,
        color,
        background: bg ?? hexA(color, 0.12),
      }}
    >
      {leading}
      {children}
    </span>
  );
}

export function IOSSheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        zIndex: 100,
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          background: IOS.groupedBg,
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          paddingBottom: 28,
          maxHeight: "85%",
          overflow: "auto",
          boxShadow: "0 -10px 30px -10px rgba(0,0,0,0.2)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", paddingTop: 6 }}>
          <div
            style={{
              width: 36,
              height: 5,
              borderRadius: 999,
              background: "rgba(60,60,67,0.3)",
            }}
          />
        </div>
        {title && (
          <div
            style={{
              fontSize: 17,
              fontWeight: 600,
              textAlign: "center",
              padding: "10px 16px 4px",
            }}
          >
            {title}
          </div>
        )}
        {children}
      </div>
    </div>
  );
}

export function IOSCallout({
  icon,
  tint = IOS.blue,
  children,
}: {
  icon?: ReactNode;
  tint?: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 8,
        padding: "10px 12px",
        background: hexA(tint, 0.1),
        borderRadius: 10,
        alignItems: "flex-start",
      }}
    >
      {icon && <div style={{ color: tint, flexShrink: 0, marginTop: 1 }}>{icon}</div>}
      <div style={{ fontSize: 13, color: IOS.label, lineHeight: 1.4 }}>{children}</div>
    </div>
  );
}

function hexA(hex: string, a: number) {
  if (hex.startsWith("rgba")) return hex;
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}

export function IOSStatusDot({
  color = IOS.green,
  size = 8,
}: {
  color?: string;
  size?: number;
}) {
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        borderRadius: 999,
        background: color,
        flexShrink: 0,
      }}
    />
  );
}
