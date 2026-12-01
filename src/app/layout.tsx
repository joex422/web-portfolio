import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";

const kanit = Kanit({
  variable: "--font-kanit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zaw Wana -- Senior Cloud DevOps Engineer",
  description:
    "Zaw Wana is a Certified Kubernetes Administrator and Senior Cloud DevOps Engineer in Singapore, working on Azure, GCC and SHIP-HATS. Explore production platforms, GitOps delivery, IoT systems, and engineering experience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${kanit.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#0C0C0C]">{children}</body>
    </html>
  );
}
