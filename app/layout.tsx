import { Sora, DM_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import ConditionalLayout from "@/components/layout/ConditionalLayout";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-price",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Orange Commerce | Bangladesh's Smartest Shop",
  description: "Retail shop for smartphones, gadgets, and electronics in Bangladesh.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${sora.variable} ${spaceGrotesk.variable} font-sans antialiased bg-white text-dark`}
      >
        <ConditionalLayout>
          {children}
        </ConditionalLayout>
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
