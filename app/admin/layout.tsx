"use client";

import { usePathname } from "next/navigation";
import { Sidebar } from "@/components/admin/sidebar";
import { usePrefetch } from "@/lib/prefetch";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  // Prefetch de dados para carregamento mais rápido
  usePrefetch();

  return (
    <div className="flex h-screen">
      {!isLoginPage && (
        <Sidebar />
      )}
      <div className={`flex-1 ${!isLoginPage ? "p-6 overflow-auto" : ""}`}>
        {children}
      </div>
    </div>
  );
}