"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogoFull } from "@/components/logo";
import { toast } from "sonner";

export default function RequestResetPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Informe o email cadastrado");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        toast.error(data?.error || "Falha ao enviar recuperação");
        return;
      }
      toast.success("Solicitação enviada! Verifique seu email.");
      if (data.resetUrl) setSentUrl(data.resetUrl);
    } catch (_) {
      toast.error("Erro ao solicitar recuperação");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="bg-blue-600 p-8 text-center">
          <Link href="/" className="inline-block">
            <LogoFull className="text-white" size="lg" />
          </Link>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/80 text-white px-3 py-1 text-xs">
            Recuperar acesso
          </div>
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className="mt-1" required />
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
              {loading ? "Enviando..." : "Enviar link de recuperação"}
            </Button>
          </form>

          {sentUrl && (
            <div className="mt-4 text-sm text-gray-600">
              Para teste local, você pode acessar: <Link href={sentUrl} className="text-blue-600 underline">{sentUrl}</Link>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/login" className="text-sm text-blue-600 hover:underline">Voltar para o login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}