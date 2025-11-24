"use client";

import { useEffect, useMemo, useState } from "react";
import { AdminHeader } from "@/components/admin/header";
import PageHeader from "@/components/admin/page-header";

type PageItem = {
  id: string;
  title: string;
  slug: string;
  content?: string;
  createdAt?: string;
  updatedAt?: string;
};

export default function PaginasAdminPage() {
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<PageItem | null>(null);

  async function fetchPages() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/pages");
      const json = await res.json();
      if (json?.ok) setPages(json.data || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchPages();
  }, []);

  function openNew() {
    setEditing(null);
    setShowForm(true);
  }

  function openEdit(p: PageItem) {
    setEditing(p);
    setShowForm(true);
  }

  async function handleDelete(id: string) {
    if (!confirm("Excluir esta página?")) return;
    try {
      const res = await fetch(`/api/admin/pages?id=${encodeURIComponent(id)}`, { method: "DELETE" });
      const json = await res.json();
      if (json?.ok) {
        setPages((s) => s.filter((x) => x.id !== id));
      } else {
        alert(json?.error || "Erro ao excluir");
      }
    } catch (e) {
      console.error(e);
      alert("Erro ao excluir");
    }
  }

  async function handleSave(payload: { title: string; slug: string; content?: string }) {
    try {
      const method = editing ? "PUT" : "POST";
      const body = editing ? { ...payload, id: editing.id } : payload;
      const res = await fetch("/api/admin/pages", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (!json?.ok) {
        alert(json?.error || "Erro ao salvar");
        return;
      }
      if (editing) {
        setPages((s) => s.map((p) => (p.id === json.data.id ? json.data : p)));
      } else {
        setPages((s) => [json.data, ...s]);
      }
      setShowForm(false);
    } catch (e) {
      console.error(e);
      alert("Erro ao salvar");
    }
  }

  const filtered = useMemo(() => {
    if (!query) return pages;
    const q = query.toLowerCase();
    return pages.filter((p) => p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q));
  }, [pages, query]);

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <AdminHeader />

      <main className="flex-1 overflow-y-auto p-6">
        <PageHeader
          title="Páginas"
          subtitle="Gerencie as páginas estáticas do site"
          actions={
            <div className="flex items-center space-x-2">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar..."
                className="border rounded px-3 py-2 text-sm"
              />
              <button onClick={openNew} className="bg-blue-600 text-white px-3 py-2 rounded text-sm">
                Nova página
              </button>
            </div>
          }
        />

        <div className="mt-6">
          {loading ? (
            <div>Carregando...</div>
          ) : filtered.length === 0 ? (
            <div className="rounded-md border p-6 text-gray-600">Ainda não há páginas cadastradas. Você pode adicionar páginas estáticas aqui para o site.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="text-left text-sm text-gray-600">
                    <th className="py-2">Título</th>
                    <th className="py-2">Slug</th>
                    <th className="py-2">Atualizado</th>
                    <th className="py-2">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((p) => (
                    <tr key={p.id} className="border-t">
                      <td className="py-3">{p.title}</td>
                      <td className="py-3 text-sm text-gray-600">{p.slug}</td>
                      <td className="py-3 text-sm text-gray-600">{p.updatedAt ? new Date(p.updatedAt).toLocaleString() : '-'}</td>
                      <td className="py-3">
                        <div className="flex gap-2">
                          <button onClick={() => openEdit(p)} className="px-2 py-1 bg-yellow-400 rounded text-sm">Editar</button>
                          <button onClick={() => handleDelete(p.id)} className="px-2 py-1 bg-red-500 text-white rounded text-sm">Excluir</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {showForm && (
          <PageForm
            initial={editing}
            onCancel={() => setShowForm(false)}
            onSave={handleSave}
          />
        )}
      </main>
    </div>
  );
}

function PageForm({ initial, onCancel, onSave }: { initial: PageItem | null; onCancel: () => void; onSave: (data: { title: string; slug: string; content?: string }) => void }) {
  const [title, setTitle] = useState(initial?.title || "");
  const [slug, setSlug] = useState(initial?.slug || "");
  const [content, setContent] = useState(initial?.content || "");

  return (
    <div className="fixed inset-0 bg-black/40 flex items-start justify-center p-6 z-50">
      <div className="bg-white rounded shadow max-w-2xl w-full">
        <div className="p-4 border-b flex items-center justify-between">
          <h3 className="text-lg font-medium">{initial ? 'Editar página' : 'Nova página'}</h3>
          <div className="space-x-2">
            <button onClick={onCancel} className="px-3 py-1 rounded">Cancelar</button>
          </div>
        </div>
        <div className="p-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-700">Título</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-gray-700">Slug</label>
            <input value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full border rounded px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm text-gray-700">Conteúdo</label>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={8} className="w-full border rounded px-3 py-2" />
          </div>
          <div className="flex justify-end space-x-2">
            <button onClick={onCancel} className="px-4 py-2 rounded border">Cancelar</button>
            <button
              onClick={() => {
                if (!title.trim() || !slug.trim()) return alert('Título e slug são obrigatórios');
                onSave({ title: title.trim(), slug: slug.trim(), content });
              }}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Salvar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

