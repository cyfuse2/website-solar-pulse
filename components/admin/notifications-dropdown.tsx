"use client";

import { useState, useEffect } from "react";
import { Bell, X, MessageSquare, DollarSign, Calendar, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Notification {
  id: string;
  type: "message" | "quote" | "event" | "success";
  title: string;
  description: string;
  time: string;
  read: boolean;
  link?: string;
}

export function NotificationsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Recarrega ao abrir para garantir dados atualizados
  useEffect(() => {
    if (isOpen) fetchNotifications();
  }, [isOpen]);

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      
      // Buscar mensagens não lidas
      const messagesRes = await fetch("/api/admin/messages");
      const messages = await messagesRes.json();
      const unreadMessages = Array.isArray(messages) 
        ? messages.filter((m: any) => !m.read).slice(0, 3)
        : [];

      // Buscar orçamentos pendentes
      const quotesRes = await fetch("/api/admin/quotes");
      const quotes = await quotesRes.json();
      const pendingQuotes = Array.isArray(quotes)
        ? quotes.filter((q: any) => q.status === "pending").slice(0, 3)
        : [];

      // Converter para notificações
      const messageNotifications: Notification[] = unreadMessages.map((m: any) => ({
        id: `msg-${m.id}`,
        type: "message" as const,
        title: "Nova mensagem",
        description: `${m.name ?? m.email ?? "Contato"} enviou uma mensagem`,
        time: getRelativeTime(m.createdAt),
        read: false,
        link: "/admin/mensagens",
      }));

      const quoteNotifications: Notification[] = pendingQuotes.map((q: any) => ({
        id: `quote-${q.id}`,
        type: "quote" as const,
        title: "Novo orçamento",
        description: `${q.name} solicitou um orçamento`,
        time: getRelativeTime(q.createdAt),
        read: false,
        link: "/admin/orcamentos",
      }));

      const eventsRes = await fetch("/api/admin/events?upcoming=true&days=3");
      const events = await eventsRes.json();
      const upcomingEvents = Array.isArray(events) ? events.slice(0, 3) : [];

      const eventNotifications: Notification[] = upcomingEvents.map((e: any) => ({
        id: `event-${e.id}`,
        type: "event" as const,
        title: "Evento próximo",
        description: `${e.title}${e.location ? ` • ${e.location}` : ""}`,
        time: getFutureRelativeTime(e.date, e.time),
        read: false,
        link: "/admin/agenda",
      }));

      setNotifications([...messageNotifications, ...quoteNotifications, ...eventNotifications]);
    } catch (error) {
      console.error("Erro ao carregar notificações:", error);
    } finally {
      setLoading(false);
    }
  };

  const getRelativeTime = (date: string) => {
    const now = new Date();
    const past = new Date(date);
    const diffMs = now.getTime() - past.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Agora";
    if (diffMins < 60) return `${diffMins}min atrás`;
    if (diffHours < 24) return `${diffHours}h atrás`;
    if (diffDays === 1) return "Ontem";
    return `${diffDays} dias atrás`;
  };

  const getFutureRelativeTime = (date: string, time?: string | null) => {
    const today = new Date();
    const eventDate = new Date(date);
    today.setHours(0, 0, 0, 0);
    eventDate.setHours(0, 0, 0, 0);
    const diffDays = Math.round(
      (eventDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    if (diffDays <= 0) return time ? `Hoje • ${time}` : "Hoje";
    if (diffDays === 1) return time ? `Amanhã • ${time}` : "Amanhã";
    return time ? `Em ${diffDays} dias • ${time}` : `Em ${diffDays} dias`;
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true }))
    );
  };

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getIcon = (type: string) => {
    switch (type) {
      case "message":
        return <MessageSquare className="h-5 w-5 text-blue-500" />;
      case "quote":
        return <DollarSign className="h-5 w-5 text-green-500" />;
      case "event":
        return <Calendar className="h-5 w-5 text-purple-500" />;
      case "success":
        return <CheckCircle className="h-5 w-5 text-emerald-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div className="relative">
      {/* Botão de notificações */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <Bell className="h-5 w-5 text-gray-600" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 flex items-center justify-center h-4 w-4 bg-red-500 text-white text-xs rounded-full animate-pulse">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown de notificações */}
      {isOpen && (
        <>
          {/* Overlay para fechar ao clicar fora */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Painel de notificações */}
          <div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-xl border border-gray-200 z-50 overflow-hidden">
            {/* Header */}
            <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-gray-50">
              <h3 className="font-semibold text-gray-800">Notificações</h3>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={markAllAsRead}
                  className="text-xs"
                >
                  Marcar todas como lidas
                </Button>
              )}
            </div>

            {/* Lista de notificações */}
            <div className="max-h-96 overflow-y-auto">
              {loading ? (
                <div className="p-8 text-center text-gray-500">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
                  Carregando...
                </div>
              ) : notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <Bell className="h-12 w-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">Nenhuma notificação</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 hover:bg-gray-50 transition-colors cursor-pointer ${
                        !notification.read ? "bg-blue-50" : ""
                      }`}
                      onClick={() => {
                        if (notification.link) {
                          window.location.href = notification.link;
                        }
                      }}
                    >
                      <div className="flex items-start gap-3">
                        <div className="flex-shrink-0 mt-1">
                          {getIcon(notification.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900">
                            {notification.title}
                          </p>
                          <p className="text-sm text-gray-600 truncate">
                            {notification.description}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {notification.time}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            removeNotification(notification.id);
                          }}
                          className="flex-shrink-0 text-gray-400 hover:text-gray-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
              <div className="px-4 py-3 border-t border-gray-200 bg-gray-50">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    window.location.href = "/admin/mensagens";
                  }}
                  className="text-sm text-primary hover:text-primary/80 font-medium w-full text-center"
                >
                  Ver todas as notificações
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
