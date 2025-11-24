"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import PageHeader from "@/components/admin/page-header";
import { Search, MoreVertical, Mail, Trash2, Reply, CheckCircle, Loader2 } from "lucide-react";

interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  message: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function MensagensPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<Message[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [messageToDelete, setMessageToDelete] = useState<Message | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => { 
    fetchMessages(); 
  }, []);

  const fetchMessages = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/admin/messages", {
        // Cache a resposta por 30 segundos
        next: { revalidate: 30 }
      });
      
      if (response.ok) {
        const data = await response.json();
        const messagesArray = Array.isArray(data) ? data : [];
        setMessages(messagesArray);
        setFilteredMessages(messagesArray);
      }
    } catch (error) {
      console.error("Erro ao carregar mensagens:", error);
      setMessages([]);
      setFilteredMessages([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const filtered = messages.filter((message) =>
      message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      message.message.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMessages(filtered);
  }, [searchTerm, messages]);

  const handleViewMessage = (message: Message) => {
    setSelectedMessage(message);
    setIsViewDialogOpen(true);
    if (message.status === "unread") { handleMarkAsRead(message.id); }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      const response = await fetch("/api/admin/messages", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: "read" }),
      });
      if (response.ok) {
        setMessages(messages.map(msg => msg.id === id ? { ...msg, status: "read" } : msg));
      }
    } catch (error) {
      console.error("Erro ao marcar mensagem como lida:", error);
    }
  };

  const handleDeleteMessage = async () => {
    if (!messageToDelete) return;
    try {
      const response = await fetch(`/api/admin/messages?id=${messageToDelete.id}`, { method: "DELETE" });
      if (response.ok) {
        setMessages(messages.filter(msg => msg.id !== messageToDelete.id));
        setIsDeleteDialogOpen(false);
        setMessageToDelete(null);
      }
    } catch (error) {
      console.error("Erro ao deletar mensagem:", error);
    }
  };

  const openDeleteDialog = (message: Message) => {
    setMessageToDelete(message);
    setIsDeleteDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline", label: string }> = {
      unread: { variant: "default", label: "Não Lida" },
      read: { variant: "secondary", label: "Lida" },
      replied: { variant: "outline", label: "Respondida" },
    };
    const config = variants[status] || variants.unread;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  };

  if (isLoading) {
    return (<div className="flex items-center justify-center min-h-screen"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>);
  }

  return (
    <div className="space-y-6">
      <PageHeader title="Mensagens" subtitle="Gerencie as mensagens recebidas através do formulário de contato" />
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar por nome, email ou mensagem..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
        </div>
      </div>
      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>Data</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {!Array.isArray(filteredMessages) || filteredMessages.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Nenhuma mensagem encontrada</TableCell></TableRow>
            ) : (
              filteredMessages.map((message) => (
                <TableRow key={message.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>{getStatusBadge(message.status)}</TableCell>
                  <TableCell className="font-medium">{message.name}</TableCell>
                  <TableCell>{message.email}</TableCell>
                  <TableCell>{message.phone || "-"}</TableCell>
                  <TableCell>{formatDate(message.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" size="sm"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewMessage(message)}><Mail className="mr-2 h-4 w-4" />Ver Mensagem</DropdownMenuItem>
                        {message.status !== "read" && (<DropdownMenuItem onClick={() => handleMarkAsRead(message.id)}><CheckCircle className="mr-2 h-4 w-4" />Marcar como Lida</DropdownMenuItem>)}
                        <DropdownMenuItem onClick={() => openDeleteDialog(message)} className="text-red-600"><Trash2 className="mr-2 h-4 w-4" />Excluir</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Mensagem de {selectedMessage?.name}</DialogTitle>
            <DialogDescription>{selectedMessage?.email} - {selectedMessage?.phone || "Sem telefone"}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {selectedMessage?.subject && (<div><h4 className="font-semibold mb-1">Assunto:</h4><p className="text-sm text-muted-foreground">{selectedMessage.subject}</p></div>)}
            <div><h4 className="font-semibold mb-1">Mensagem:</h4><p className="text-sm text-muted-foreground whitespace-pre-wrap">{selectedMessage?.message}</p></div>
            <div><p className="text-xs text-muted-foreground">Recebida em: {selectedMessage && formatDate(selectedMessage.createdAt)}</p></div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>Fechar</Button>
            <Button onClick={() => window.location.href = `mailto:${selectedMessage?.email}`}><Reply className="mr-2 h-4 w-4" />Responder por Email</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>Tem certeza que deseja excluir a mensagem de {messageToDelete?.name}? Esta ação não pode ser desfeita.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={handleDeleteMessage}><Trash2 className="mr-2 h-4 w-4" />Excluir</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
