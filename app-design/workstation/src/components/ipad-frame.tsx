"use client";

import { Box, Group, Text } from "@mantine/core";

const DEVICE = {
  width: 540,
  height: 720,
  bezel: 14,
  outerRadius: 36,
  innerRadius: 22,
};

export function IPadFrame({
  children,
  time = "9:41",
}: {
  children: React.ReactNode;
  time?: string;
}) {
  return (
    <Box
      style={{
        width: DEVICE.width,
        height: DEVICE.height,
        position: "relative",
        background:
          "linear-gradient(160deg, #2c2c2e 0%, #1c1c1e 60%, #2a2a2c 100%)",
        borderRadius: DEVICE.outerRadius,
        padding: DEVICE.bezel,
        boxShadow:
          "0 40px 80px -20px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.06) inset, 0 0 0 1.5px #0a0a0a",
      }}
    >
      <Box
        style={{
          position: "absolute",
          top: -1.5,
          right: 60,
          width: 50,
          height: 3,
          background: "#0a0a0a",
          borderRadius: "2px 2px 0 0",
        }}
      />
      <Box
        style={{
          position: "absolute",
          right: -1.5,
          top: 80,
          width: 3,
          height: 38,
          background: "#0a0a0a",
          borderRadius: "0 2px 2px 0",
        }}
      />
      <Box
        style={{
          position: "absolute",
          right: -1.5,
          top: 130,
          width: 3,
          height: 38,
          background: "#0a0a0a",
          borderRadius: "0 2px 2px 0",
        }}
      />

      <Box
        style={{
          position: "absolute",
          top: DEVICE.bezel - 4,
          left: "50%",
          transform: "translateX(-50%)",
          width: 6,
          height: 6,
          borderRadius: 999,
          background: "#0a0a0a",
          zIndex: 20,
          boxShadow: "0 0 0 1px rgba(255,255,255,0.05)",
        }}
      />

      <Box
        style={{
          background: "var(--mantine-color-body)",
          borderRadius: DEVICE.innerRadius,
          height: "100%",
          width: "100%",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <Box
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 15,
            paddingTop: 10,
            paddingLeft: 28,
            paddingRight: 28,
          }}
        >
          <Group justify="space-between" gap={0} wrap="nowrap">
            <Text size="12px" fw={600}>
              {time}
            </Text>
            <Group gap={6} wrap="nowrap">
              <BarSignal />
              <WifiGlyph />
              <BatteryGlyph />
            </Group>
          </Group>
        </Box>

        <Box
          style={{
            position: "absolute",
            top: 36,
            bottom: 0,
            left: 0,
            right: 0,
            overflow: "auto",
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}

function BarSignal() {
  return (
    <svg width="16" height="10" viewBox="0 0 17 11" fill="currentColor">
      <rect x="0" y="7" width="3" height="4" rx="0.5" />
      <rect x="4.5" y="5" width="3" height="6" rx="0.5" />
      <rect x="9" y="2.5" width="3" height="8.5" rx="0.5" />
      <rect x="13.5" y="0" width="3" height="11" rx="0.5" />
    </svg>
  );
}

function WifiGlyph() {
  return (
    <svg width="15" height="10" viewBox="0 0 16 11" fill="currentColor">
      <path d="M8 2.5C5.3 2.5 2.85 3.55 1 5.3l1.4 1.4c1.55-1.5 3.5-2.3 5.6-2.3s4.05.8 5.6 2.3L15 5.3C13.15 3.55 10.7 2.5 8 2.5z" />
      <path d="M8 5.5c-1.8 0-3.45.7-4.7 1.85l1.4 1.4C5.6 7.95 6.75 7.5 8 7.5s2.4.45 3.3 1.25l1.4-1.4C11.45 6.2 9.8 5.5 8 5.5z" />
      <circle cx="8" cy="10" r="1.5" />
    </svg>
  );
}

function BatteryGlyph() {
  return (
    <svg width="25" height="11" viewBox="0 0 27 12" fill="none">
      <rect
        x="0.5"
        y="0.5"
        width="22"
        height="11"
        rx="3"
        stroke="currentColor"
        opacity="0.4"
      />
      <rect x="24" y="3.5" width="2" height="5" rx="1" fill="currentColor" />
      <rect x="2" y="2" width="17" height="8" rx="1.5" fill="currentColor" />
    </svg>
  );
}
