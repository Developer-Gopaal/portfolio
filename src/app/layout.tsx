import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import SmoothScrolling from "@/components/ui/SmoothScrolling";
import DynamicBackground from "@/components/ui/DynamicBackground";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  title: "Gopal | Software Developer",
  description: "Modern portfolio of a Software Developer specializing in frontend and full-stack development. Built with Next.js, Framer Motion, and Tailwind CSS.",
};

export const viewport: Viewport = {
  themeColor: "#020617",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${jakarta.className} bg-[#020617] text-white min-h-screen antialiased flex flex-col`}>
        <SmoothScrolling>
          {/* Animated dynamic background */}
          <DynamicBackground />
          <main className="flex-grow z-10 relative">
            {children}
          </main>
        </SmoothScrolling>
      </body>
    </html>
  );
}
