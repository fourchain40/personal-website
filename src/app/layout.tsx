import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Background from "@/app/components/Background";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://naadkundu.xyz"),
  title: {
    default: "Naad Kundu",
    template: "%s | Naad Kundu",
  },
  description:
    "Consultant at Appian. UVA Computer Science. Curious about AI, automation, and building things.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://naadkundu.xyz",
    siteName: "Naad Kundu",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${spaceGrotesk.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Background />
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 tracking-[-0.01em]">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
