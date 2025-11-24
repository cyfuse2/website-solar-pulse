"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MoreVertical, Mail, Trash2, CheckCircle, Loader2, Phone, User, X, Clock } from "lucide-react";

interface Quote {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  message: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function OrcamentosPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [filteredQuotes, setFilteredQuotes] = useState<Quote[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedQuote, setSelectedQuote] = useState<Quote | null>(null);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [quoteToDelete, setQuoteToDelete] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => { 
    fetchQuotes(); 
  }, []);

  const fetchQuotes = async () => {
    try {
      setIsLoading(true);
      const response = await fetch("/api/admin/quotes", {
        // Cache a resposta por 30 segundos
        next: { revalidate: 30 }
      });
      if (response.ok) {
        const data = await response.json();
        setQuotes(data);
        setFilteredQuotes(data);
      }
    } catch (error) {
      console.error("Erro ao carregar orçamentos:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let filtered = quotes.filter((quote) =>
      quote.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (quote.name && quote.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (quote.phone && quote.phone.includes(searchTerm))
    );

    if (statusFilter !== "all") {
      filtered = filtered.filter((quote) => quote.status === statusFilter);
    }

    setFilteredQuotes(filtered);
  }, [searchTerm, quotes, statusFilter]);

  const handleViewQuote = (quote: Quote) => {
    setSelectedQuote(quote);
    setIsViewDialogOpen(true);
  };

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch("/api/admin/quotes", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (response.ok) {
        setQuotes(quotes.map(quote => quote.id === id ? { ...quote, status: newStatus } : quote));
        if (selectedQuote?.id === id) {
          setSelectedQuote({ ...selectedQuote, status: newStatus });
        }
      }
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  };

  const handleDeleteQuote = async () => {
    if (!quoteToDelete) return;
    try {
      const response = await fetch(`/api/admin/quotes?id=${quoteToDelete.id}`, { method: "DELETE" });
      if (response.ok) {
        setQuotes(quotes.filter(quote => quote.id !== quoteToDelete.id));
        setIsDeleteDialogOpen(false);
        setQuoteToDelete(null);
      }
    } catch (error) {
      console.error("Erro ao deletar orçamento:", error);
    }
  };

  const openDeleteDialog = (quote: Quote) => {
    setQuoteToDelete(quote);
    setIsDeleteDialogOpen(true);
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline" | "destructive", label: string, color: string }> = {
      pending: { variant: "default", label: "Pendente", color: "bg-yellow-500" },
      contacted: { variant: "secondary", label: "Contatado", color: "bg-blue-500" },
      converted: { variant: "outline", label: "Convertido", color: "bg-green-500" },
      cancelled: { variant: "destructive", label: "Cancelado", color: "bg-red-500" },
    };
    const config = variants[status] || variants.pending;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit",
    });
  };

  const getStatusStats = () => {
    return {
      total: quotes.length,
      pending: quotes.filter(q => q.status === "pending").length,
      contacted: quotes.filter(q => q.status === "contacted").length,
      converted: quotes.filter(q => q.status === "converted").length,
      cancelled: quotes.filter(q => q.status === "cancelled").length,
    };
  };

  const stats = getStatusStats();

  if (isLoading) {
    return (<div className="flex items-center justify-center min-h-screen"><Loader2 className="h-8 w-8 animate-spin text-primary" /></div>);
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Orçamentos</h1>
        <p className="text-muted-foreground mt-2">Gerencie as solicitações de orçamento recebidas</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Total</div>
          <div className="text-2xl font-bold">{stats.total}</div>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Pendentes</div>
          <div className="text-2xl font-bold text-yellow-600">{stats.pending}</div>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Contatados</div>
          <div className="text-2xl font-bold text-blue-600">{stats.contacted}</div>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Convertidos</div>
          <div className="text-2xl font-bold text-green-600">{stats.converted}</div>
        </div>
        <div className="bg-white rounded-lg border p-4">
          <div className="text-sm text-muted-foreground">Cancelados</div>
          <div className="text-2xl font-bold text-red-600">{stats.cancelled}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar por email, nome ou telefone..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10" />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filtrar por status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="pending">Pendentes</SelectItem>
            <SelectItem value="contacted">Contatados</SelectItem>
            <SelectItem value="converted">Convertidos</SelectItem>
            <SelectItem value="cancelled">Cancelados</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Nome</TableHead>
              <TableHead>Telefone</TableHead>
              <TableHead>Data</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredQuotes.length === 0 ? (
              <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Nenhum orçamento encontrado</TableCell></TableRow>
            ) : (
              filteredQuotes.map((quote) => (
                <TableRow key={quote.id} className="cursor-pointer hover:bg-muted/50">
                  <TableCell>{getStatusBadge(quote.status)}</TableCell>
                  <TableCell className="font-medium">{quote.email}</TableCell>
                  <TableCell>{quote.name || "-"}</TableCell>
                  <TableCell>{quote.phone || "-"}</TableCell>
                  <TableCell>{formatDate(quote.createdAt)}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild><Button variant="ghost" size="sm"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => handleViewQuote(quote)}><Mail className="mr-2 h-4 w-4" />Ver Detalhes</DropdownMenuItem>
                        {quote.status === "pending" && (
                          <DropdownMenuItem onClick={() => handleUpdateStatus(quote.id, "contacted")}><CheckCircle className="mr-2 h-4 w-4" />Marcar como Contatado</DropdownMenuItem>
                        )}
                        {quote.status === "contacted" && (
                          <DropdownMenuItem onClick={() => handleUpdateStatus(quote.id, "converted")}><CheckCircle className="mr-2 h-4 w-4" />Marcar como Convertido</DropdownMenuItem>
                        )}
                        {(quote.status === "pending" || quote.status === "contacted") && (
                          <DropdownMenuItem onClick={() => handleUpdateStatus(quote.id, "cancelled")}><X className="mr-2 h-4 w-4" />Cancelar</DropdownMenuItem>
                        )}
                        <DropdownMenuItem onClick={() => openDeleteDialog(quote)} className="text-red-600"><Trash2 className="mr-2 h-4 w-4" />Excluir</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* View Dialog */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detalhes do Orçamento</DialogTitle>
            <DialogDescription>Informações da solicitação de orçamento</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-1 flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email:
                </h4>
                <p className="text-sm text-muted-foreground">{selectedQuote?.email}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-1 flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Status:
                </h4>
                <div>{selectedQuote && getStatusBadge(selectedQuote.status)}</div>
              </div>
            </div>
            {selectedQuote?.name && (
              <div>
                <h4 className="font-semibold mb-1 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Nome:
                </h4>
                <p className="text-sm text-muted-foreground">{selectedQuote.name}</p>
              </div>
            )}
            {selectedQuote?.phone && (
              <div>
                <h4 className="font-semibold mb-1 flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  Telefone:
                </h4>
                <p className="text-sm text-muted-foreground">{selectedQuote.phone}</p>
              </div>
            )}
            {selectedQuote?.message && (
              <div>
                <h4 className="font-semibold mb-1">Mensagem:</h4>
                <p className="text-sm text-muted-foreground whitespace-pre-wrap">{selectedQuote.message}</p>
              </div>
            )}
            <div className="border-t pt-4">
              <h4 className="font-semibold mb-2">Atualizar Status:</h4>
              <Select 
                value={selectedQuote?.status} 
                onValueChange={(value) => selectedQuote && handleUpdateStatus(selectedQuote.id, value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="contacted">Contatado</SelectItem>
                  <SelectItem value="converted">Convertido</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Recebido em: {selectedQuote && formatDate(selectedQuote.createdAt)}</p>
              <p className="text-xs text-muted-foreground">Última atualização: {selectedQuote && formatDate(selectedQuote.updatedAt)}</p>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>Fechar</Button>
            <Button onClick={() => window.location.href = `mailto:${selectedQuote?.email}`}>
              <Mail className="mr-2 h-4 w-4" />
              Enviar Email
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Exclusão</DialogTitle>
            <DialogDescription>Tem certeza que deseja excluir o orçamento de {quoteToDelete?.email}? Esta ação não pode ser desfeita.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Cancelar</Button>
            <Button variant="destructive" onClick={handleDeleteQuote}><Trash2 className="mr-2 h-4 w-4" />Excluir</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
