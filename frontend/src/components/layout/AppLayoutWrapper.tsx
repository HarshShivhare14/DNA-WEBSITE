"use client";

import Header from "@/components/Header";
import Footer from "@/app/home/components/Footer";
import { PageReveal } from "@/components/layout/PageReveal";

export function AppLayoutWrapper({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <div id="main-content" className="flex-1 flex flex-col">
        <PageReveal>{children}</PageReveal>
      </div>
      <Footer />
    </>
  );
}
