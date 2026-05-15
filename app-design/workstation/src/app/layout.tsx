import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { theme } from "@/lib/theme";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ajaia · AI Translator for Healthcare",
  description:
    "Real-time, medically accurate translation for bedside clinical conversations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      {...mantineHtmlProps}
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(circle at 20% 10%, var(--mantine-color-clinical-0), transparent 50%), radial-gradient(circle at 80% 80%, var(--mantine-color-trust-0), transparent 50%), var(--mantine-color-gray-0)",
        }}
      >
        <MantineProvider theme={theme} defaultColorScheme="light">
          <Notifications position="top-right" />
          <main style={{ padding: "32px 24px" }}>{children}</main>
        </MantineProvider>
      </body>
    </html>
  );
}
