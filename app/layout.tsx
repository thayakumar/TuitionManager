import "./globals.css";
import type { Metadata, Viewport } from "next";
import {NotificationProvider} from "@/components/notification-provider";
import Nav from "@/components/Nav";
import { BusyProvider } from "@/components/action-busy";
import { LayoutShell } from "@/components/layout-shell";
import { MainWrapper } from "@/components/main-wrapper";
import { Toaster } from "sonner";
import { Bricolage_Grotesque, Inter, Lilita_One } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const lilitaOne = Lilita_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-quest-display",
});

export const metadata: Metadata = {
  title: "TuitionHub",
  description: "Tuition management — schedule, attendance, reports, invoices",
  manifest: "/manifest.json?v=teal",
  icons: {
    icon: [
      {url: "/favicon.ico?v=teal", sizes: "any"},
      {url: "/favicon.svg?v=teal", type: "image/svg+xml", sizes: "any"},
    ],
    shortcut: "/favicon.ico?v=teal",
    apple: [{url: "/apple-touch-icon.png?v=teal", sizes: "180x180", type: "image/png"}],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "TuitionHub",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0F766E",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${bricolage.variable} ${lilitaOne.variable}`}>
      <body className="antialiased font-sans">
        <BusyProvider>
          <NotificationProvider>
          <LayoutShell>
            <Nav />
            <MainWrapper>{children}</MainWrapper>
          </LayoutShell>
          <Toaster richColors position="top-right" closeButton />
          </NotificationProvider>
        </BusyProvider>
      </body>
    </html>
  );
}
