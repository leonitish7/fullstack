import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Cursor } from "@/components/Cursor";
import { Dock } from "@/components/Dock";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "B.Tech CS Portfolio",
  description: "A highly immersive, multi-page Full-Stack Developer portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body className={`${inter.className} min-h-screen antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          themes={["light", "dark", "cyberpunk"]}
        >
          <Cursor />
          <div className="relative z-10">{children}</div>
          <Dock />
        </ThemeProvider>
      </body>
    </html>
  );
}
