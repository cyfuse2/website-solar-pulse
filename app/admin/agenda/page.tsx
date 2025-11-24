"use client";

import { useState, useEffect } from "react";
import { AdminHeader } from "@/components/admin/header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { CalendarDays, Clock, MapPin, Plus, Edit, Trash2, Loader2 } from "lucide-react";

type Evento = {
  id: string;
  title: string;
  description?: string | null;
  date: string;
  time?: string | null;
  location?: string | null;
  status?: string;
}

export default function AgendaPage() {
  const [eventos, setEventos] = useState<Evento[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [date, setDate] = useState<Date>(new Date());
  const [eventoAtual, setEventoAtual] = useState<Evento | null>(null);
  const [novoEvento, setNovoEvento] = useState<Partial<Evento>>({
    title: "", description: "", date: "", time: "", location: "", status: "Agendado"
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [novoEventoDialogOpen, setNovoEventoDialogOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => { fetchEventos(); }, []);

  const fetchEventos = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/admin/events");
      if (response.ok) {
        const data = await response.json();
        setEventos(Array.isArray(data) ? data : []);
      }
    } catch (error) {
      setEventos([]);
    } finally {
      setIsLoading(false);
    }
  };

  function formatDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  const eventosDoDia = eventos.filter(evento => {
    const eventDate = new Date(evento.date);
    return formatDate(eventDate) === formatDate(date);
  });

  const proximosEventos = eventos
    .filter(evento => {
      const now = new Date();
      const dt = new Date(evento.date);
      if (evento.time) {
        const [hh, mm] = String(evento.time).split(":");
        dt.setHours(parseInt(hh || '0'), parseInt(mm || '0'), 0, 0);
      }
      return dt >= now && evento.status !== "Concluído" && evento.status !== "Cancelado";
    })
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);

  const handleVerEvento = (evento: Evento) => {
    setEventoAtual(evento);
    setEditMode(false);
    setDialogOpen(true);
  };

  const handleEditarEvento = (evento: Evento) => {
    setEventoAtual(evento);
    const dt = new Date(evento.date);
    const year = dt.getFullYear();
    const month = String(dt.getMonth() + 1).padStart(2, '0');
    const day = String(dt.getDate()).padStart(2, '0');
    setNovoEvento({
      id: evento.id,
      title: evento.title,
      description: evento.description || '',
      date: `${year}-${month}-${day}`,
      time: evento.time || '',
      location: evento.location || '',
      status: evento.status || 'Agendado',
    });
    setEditMode(true);
    setDialogOpen(true);
  };

  const handleExcluirEvento = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este evento?")) return;
    try {
      const response = await fetch(`/api/admin/events?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        // Também enviamos o ID no corpo como fallback
        body: JSON.stringify({ id }),
      });
      const json = await response.json().catch(() => null);
      if (response.ok && (json?.ok ?? true)) {
        // Atualiza lista local imediatamente para melhor feedback
        setEventos((prev) => prev.filter((e) => e.id !== id));
        setDialogOpen(false);
      } else {
        alert(json?.error || "Falha ao excluir o evento.");
      }
    } catch (error) {
      console.error("Erro ao excluir evento:", error);
      alert("Erro inesperado ao excluir o evento.");
    }
  };

  const handleSalvarEvento = async () => {
    try {
      const method = editMode ? "PUT" : "POST";
      const response = await fetch("/api/admin/events", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editMode && eventoAtual ? eventoAtual.id : undefined,
          title: novoEvento.title,
          description: novoEvento.description,
          date: novoEvento.date,
          time: novoEvento.time,
          location: novoEvento.location,
        }),
      });
      if (response.ok) {
        await fetchEventos();
        setNovoEvento({ title: "", description: "", date: "", time: "", location: "", status: "Agendado" });
        setNovoEventoDialogOpen(false);
        setDialogOpen(false);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const getStatusBadgeColor = (status?: string) => {
    switch (status) {
      case "Agendado": return "bg-blue-100 text-blue-800";
      case "Confirmado": return "bg-green-100 text-green-800";
      case "Pendente": return "bg-yellow-100 text-yellow-800";
      case "Concluído": return "bg-gray-100 text-gray-800";
      case "Cancelado": return "bg-red-100 text-red-800";
      default: return "bg-blue-100 text-blue-800";
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <AdminHeader />
      <main className="flex-1 p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">Agenda</h1>
          <Button onClick={() => {
            setEditMode(false);
            setNovoEventoDialogOpen(true);
            setNovoEvento({...novoEvento, date: formatDate(date)});
          }}>
            <Plus className="mr-2 h-4 w-4" />Novo Evento
          </Button>
        </div>
        {isLoading ? (
          <div className="flex items-center justify-center h-96">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Calendário</CardTitle>
                  <CardDescription>Selecione uma data</CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar mode="single" selected={date} onSelect={(newDate) => newDate && setDate(newDate)} className="rounded-md border" />
                </CardContent>
              </Card>
              <Card className="col-span-1 md:col-span-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Próximos Eventos</CardTitle>
                      <CardDescription>{proximosEventos.length} evento(s) agendado(s)</CardDescription>
                    </div>
                    <Button variant="link" onClick={() => setDate(new Date())}>Ver agenda</Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {proximosEventos.length > 0 ? proximosEventos.map((evento) => (
                      <div key={evento.id} className="p-4 border rounded-lg hover:bg-gray-50 cursor-pointer" onClick={() => handleVerEvento(evento)}>
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-medium">{evento.title}</h3>
                            <div className="flex items-center text-sm text-gray-500 mt-1 gap-3">
                              <div className="flex items-center">
                                <CalendarDays className="h-4 w-4 mr-1" />
                                {new Date(evento.date).toLocaleDateString('pt-BR', {day: '2-digit', month: 'short'})}
                              </div>
                              {evento.time && <div className="flex items-center"><Clock className="h-4 w-4 mr-1" />{evento.time}</div>}
                            </div>
                          </div>
                          <Badge className={getStatusBadgeColor(evento.status)}>{evento.status || "Agendado"}</Badge>
                        </div>
                        {evento.location && <div className="mt-2 text-sm flex items-center text-gray-600"><MapPin className="h-4 w-4 mr-1" />{evento.location}</div>}
                      </div>
                    )) : (
                      <div className="text-center py-8 text-gray-500">
                        <CalendarDays className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                        <p>Nenhum evento agendado</p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {/* Dialogo: Novo Evento */}
        <Dialog open={novoEventoDialogOpen} onOpenChange={setNovoEventoDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Novo Evento</DialogTitle>
              <DialogDescription>Preencha as informações do evento</DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <Input placeholder="Título" value={novoEvento.title || ""} onChange={(e) => setNovoEvento({ ...novoEvento, title: e.target.value })} />
              <Textarea placeholder="Descrição" value={novoEvento.description || ""} onChange={(e) => setNovoEvento({ ...novoEvento, description: e.target.value })} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input type="date" value={novoEvento.date || ""} onChange={(e) => setNovoEvento({ ...novoEvento, date: e.target.value })} />
                <Input type="time" value={novoEvento.time || ""} onChange={(e) => setNovoEvento({ ...novoEvento, time: e.target.value })} />
              </div>
              <Input placeholder="Local" value={novoEvento.location || ""} onChange={(e) => setNovoEvento({ ...novoEvento, location: e.target.value })} />
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setNovoEventoDialogOpen(false)}>Cancelar</Button>
              <Button onClick={handleSalvarEvento}>Salvar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Dialogo: Detalhes / Editar Evento */}
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editMode ? "Editar Evento" : "Detalhes do Evento"}</DialogTitle>
              {!editMode && <DialogDescription>Veja informações e ações do evento</DialogDescription>}
            </DialogHeader>
            {eventoAtual && !editMode && (
              <div className="space-y-2">
                <h3 className="font-medium text-lg">{eventoAtual.title}</h3>
                {eventoAtual.description && <p className="text-sm text-gray-600">{eventoAtual.description}</p>}
                <div className="flex items-center text-sm text-gray-500 mt-1 gap-3">
                  <div className="flex items-center"><CalendarDays className="h-4 w-4 mr-1" />{new Date(eventoAtual.date).toLocaleDateString('pt-BR', {day: '2-digit', month: 'short'})}</div>
                  {eventoAtual.time && <div className="flex items-center"><Clock className="h-4 w-4 mr-1" />{eventoAtual.time}</div>}
                </div>
                {eventoAtual.location && <div className="mt-2 text-sm flex items-center text-gray-600"><MapPin className="h-4 w-4 mr-1" />{eventoAtual.location}</div>}
              </div>
            )}

            {eventoAtual && editMode && (
              <div className="space-y-3">
                <Input placeholder="Título" value={novoEvento.title || ""} onChange={(e) => setNovoEvento({ ...novoEvento, title: e.target.value })} />
                <Textarea placeholder="Descrição" value={novoEvento.description || ""} onChange={(e) => setNovoEvento({ ...novoEvento, description: e.target.value })} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Input type="date" value={novoEvento.date || ""} onChange={(e) => setNovoEvento({ ...novoEvento, date: e.target.value })} />
                  <Input type="time" value={novoEvento.time || ""} onChange={(e) => setNovoEvento({ ...novoEvento, time: e.target.value })} />
                </div>
                <Input placeholder="Local" value={novoEvento.location || ""} onChange={(e) => setNovoEvento({ ...novoEvento, location: e.target.value })} />
              </div>
            )}

            <DialogFooter>
              {!editMode ? (
                <>
                  <Button variant="outline" onClick={() => setDialogOpen(false)}>Fechar</Button>
                  <Button onClick={() => { setEditMode(true); setNovoEvento({ ...eventoAtual! }); }}>Editar</Button>
                  <Button variant="destructive" onClick={() => handleExcluirEvento(eventoAtual!.id)}>
                    <Trash2 className="mr-2 h-4 w-4" />Excluir
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" onClick={() => setEditMode(false)}>Cancelar</Button>
                  <Button onClick={handleSalvarEvento}>Salvar</Button>
                </>
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
