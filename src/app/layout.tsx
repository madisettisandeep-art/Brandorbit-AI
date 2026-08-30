import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Sidebar from "@/components/layout/Sidebar";
import Navbar from "@/components/layout/Navbar";
import MobileNav from "@/components/layout/MobileNav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "BrandOrbit AI — Your AI Marketing Department",
  description:
    "Strategy. Content. Video. Publishing. Analytics. One AI Marketing Operating System for direct brands, agencies, and white-label partners.",
  keywords: [
    "AI Marketing",
    "Brand Brain",
    "Content Calendar",
    "Video Engine",
    "YouTube Studio",
    "Agency SaaS",
    "White Label Marketing",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-background text-foreground antialiased min-h-screen`}>
        <AppProvider>
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
              <Navbar />
              <main className="flex-1 p-4 lg:p-8 max-w-7xl w-full mx-auto">
                {children}
              </main>
            </div>
          </div>
          <MobileNav />
        </AppProvider>
      </body>
    </html>
  );
}
