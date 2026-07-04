"use client";

import { usePathname } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";

export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div key={pathname} className="animate-page-fade-in flex flex-col min-h-screen">
      <ScrollReveal />
      {children}
    </div>
  );
}
