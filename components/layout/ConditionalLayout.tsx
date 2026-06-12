"use client";

import { usePathname } from "next/navigation";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import CategoryNav from "@/components/layout/CategoryNav";
import Footer from "@/components/layout/Footer";
import BottomNav from "@/components/layout/BottomNav";

export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");
  const isAuth = pathname === "/login" || pathname === "/register";

  if (isAdmin || isAuth) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <div className="hidden md:block">
        <TopBar />
      </div>
      <Navbar />
      <CategoryNav />
      <main className="min-h-screen pb-20 md:pb-0">
        {children}
      </main>
      <BottomNav />
      <Footer />
    </>
  );
}
