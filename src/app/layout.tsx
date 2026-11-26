import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/onest/index.css";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileDock } from "@/components/layout/MobileDock";
import { BookingDialog } from "@/components/widgets/BookingDialog";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Ортус — стоматология в Казани. Сначала объясняем, потом лечим", template: "%s · Ортус, Казань" },
  description: "Стоматология в Казани с 2006 года. КТ, хирурги, ортодонты и детские врачи — в одной клинике на ул. Восход, 16. Концепт сайта.",
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: "Ортус — сначала объясняем, потом лечим",
    description: "Стоматология в Казани с 2006 года. 5.0 на Яндекс Картах. Концепт сайта.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    locale: "ru_RU",
    type: "website",
  },
  icons: { icon: "/img/logo-mark.png" },
};

export const viewport: Viewport = { themeColor: "#f7f5f9", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <head>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body className="pb-[76px] md:pb-0">
        <MotionProvider>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-5 focus:py-3 focus:text-white">К содержимому</a>
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <MobileDock />
          <BookingDialog />
        </MotionProvider>
      </body>
    </html>
  );
}
