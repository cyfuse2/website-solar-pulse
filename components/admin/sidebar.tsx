"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";
import {
  LayoutDashboard,
  Users,
  Settings,
  FileText,
  Image,
  MessageSquare,
  Globe,
  LogOut,
  Calculator,
  Briefcase,
  Calendar,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Clientes",
    href: "/admin/clientes",
    icon: Users,
  },
  {
    title: "Projetos",
    href: "/admin/projetos",
    icon: Briefcase,
  },
  {
    title: "Agenda",
    href: "/admin/agenda",
    icon: Calendar,
  },
  {
    title: "Páginas",
    href: "/admin/paginas",
    icon: FileText,
  },
  {
    title: "Galeria",
    href: "/admin/galeria",
    icon: Image,
  },
  {
    title: "Mensagens",
    href: "/admin/mensagens",
    icon: MessageSquare,
  },
  {
    title: "Orçamentos",
    href: "/admin/orcamentos",
    icon: Calculator,
  },
  {
    title: "Visualizar Site",
    href: "/admin/visualizar-site",
    icon: Globe,
  },
  {
    title: "Configurações",
    href: "/admin/configuracoes",
    icon: Settings,
  },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-white border-r h-full flex flex-col">
      <div className="p-6 border-b">
        <Link href="/admin" className="flex items-center space-x-2">
          <Logo size="md" variant="blue" />
          <span className="text-xl font-bold text-blue-600">Solar Pulse</span>
        </Link>
        <p className="text-xs text-gray-500 mt-1 ml-10">Área Administrativa</p>
      </div>

      <div className="flex-1 py-6 flex flex-col justify-between">
        <nav className="space-y-1 px-3">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                pathname === item.href
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-100"
              )}
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.title}
            </Link>
          ))}
        </nav>

        <div className="px-3 mt-6">
          <Link
            href="/login"
            className="flex items-center px-3 py-2 text-sm font-medium rounded-md text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut className="mr-3 h-5 w-5" />
            Sair
          </Link>
        </div>
      </div>
    </div>
  );
}

// Keep backward-compatible named export `Sidebar`
export { AdminSidebar as Sidebar };