import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import WhatsAppFab from "@/components/WhatsAppFab";
import Footer from "@/components/Footer";
import { getContactContent, getSiteConfig } from "@/lib/content";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSiteConfig();
  return {
    title: `${site.name} — Travels & Treks`,
    description: site.description,
    metadataBase: new URL("https://airplusnepal.com"),
    icons: { icon: "/favicon.ico" },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const contact = await getContactContent();
  return (
    <html lang="en" className="h-full scroll-smooth" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} antialiased min-h-screen bg-background text-foreground`}>
        <Navbar />
        {children}
        <Footer />
        <WhatsAppFab phone={contact.office.whatsapp} />
      </body>
    </html>
  );
}
