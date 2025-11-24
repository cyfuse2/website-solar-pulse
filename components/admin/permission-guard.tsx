"use client";

import { useSession } from "next-auth/react";
import { ReactNode, useEffect, useState } from "react";
import { rolePermissions } from "@/lib/users";
import { redirect } from "next/navigation";

interface PermissionGuardProps {
  permission: keyof typeof rolePermissions.admin;
  children: ReactNode;
  fallback?: ReactNode;
}

export default function PermissionGuard({
  permission,
  children,
  fallback = <div className="p-4 text-center text-red-500">Você não tem permissão para acessar este recurso.</div>
}: PermissionGuardProps) {
  const { data: session, status } = useSession();
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);

  useEffect(() => {
    if (status === "authenticated" && session?.user?.role) {
      const userRole = session.user.role as keyof typeof rolePermissions;
      const userPermissions = rolePermissions[userRole] || {};
      setHasAccess(!!userPermissions[permission]);
    } else if (status === "unauthenticated") {
      setHasAccess(false);
    }
  }, [session, status, permission]);

  // Enquanto carrega, não mostra nada
  if (status === "loading" || hasAccess === null) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  // Se não tiver acesso, mostra o fallback
  if (!hasAccess) {
    return <>{fallback}</>;
  }

  // Se tiver acesso, mostra o conteúdo
  return <>{children}</>;
}