"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertCircle } from "lucide-react";
import { LogoFull } from "@/components/logo";
import { toast } from "sonner";

export default function CadastroPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!name || !email || !password) {
      setError("Preencha todos os campos");
      setLoading(false);
      return;
    }
    if (password !== confirm) {
      setError("As senhas não conferem");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        setError(data?.error || "Falha ao cadastrar");
        setLoading(false);
        return;
      }

      // Login automático após cadastro
      const login = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });
      if (login?.error) {
        // Se falhar, apenas direciona ao login
        toast.error("Cadastro realizado, mas o login automático falhou. Faça login.");
        router.push("/login");
        return;
      }
      toast.success("Conta criada e login efetuado com sucesso!");
      router.replace("/");
      router.refresh();
    } catch (err) {
      setError("Ocorreu um erro ao cadastrar");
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
            Cadastro de Usuário
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">Criar conta</h2>
            <Link href="/login" className="text-sm text-blue-600 hover:underline">Já tenho conta</Link>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center text-red-800">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nome</label>
              <Input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" className="mt-1" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className="mt-1" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Senha</label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="mt-1" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Confirmar senha</label>
              <Input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="••••••••" className="mt-1" required />
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700">
              {loading ? "Cadastrando..." : "Cadastrar"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-blue-600 hover:underline">Voltar para o site principal</Link>
          </div>
        </div>
      </div>
    </div>
  );
}