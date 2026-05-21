import type { Metadata, Viewport } from "next";
import { fraunces, instrument, inter, jetbrains } from "./fonts";
import "./globals.css";
import { themeInitScript } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Jackie Longo — Journalist · Editor · Communications",
  description:
    "An editorial portfolio for Jackie Longo, award-winning journalist and communications professional. Long-form features, editorial strategy, and executive communications.",
  metadataBase: new URL("https://writtenbyjackie.com"),
  openGraph: {
    title: "Jackie Longo — Written By",
    description: "Words that move rooms, decisions, and headlines.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0a09" },
    { media: "(prefers-color-scheme: light)", color: "#f4eddc" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${fraunces.variable} ${instrument.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        {/* SSR-safe theme init — runs before paint to avoid flash */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-bg text-fg">{children}</body>
    </html>
  );
}
