import type { Metadata } from "next";
import { Fira_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { CartProvider } from "@/components/providers/CartProvider";
import PageWrapper from "@/components/layout/PageWrapper";

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fira-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "vstories | Premium Herbal Care",
  description: "Experience the essence of nature with vstories herbal haircare and skincare.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={firaSans.variable}>
      <body className="antialiased bg-brand-bg text-primary overflow-x-hidden">
        <SmoothScroll>
          <CartProvider>
            <PageWrapper>
              {children}
            </PageWrapper>
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
