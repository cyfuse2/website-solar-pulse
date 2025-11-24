"use client";

import { useEffect, useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle } from "lucide-react";
import { LogoFull } from "@/components/logo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setError("Email ou senha inválidos");
        setIsLoading(false);
        return;
      }

      // Persist credentials if requested (encode to avoid plain text in storage)
      try {
        if (rememberMe && typeof window !== 'undefined') {
          const enc = (s: string) => {
            try { return window.btoa(unescape(encodeURIComponent(s))); } catch { return window.btoa(s); }
          };
          localStorage.setItem('admin_remember', '1');
          localStorage.setItem('admin_email', enc(email));
          localStorage.setItem('admin_password', enc(password));
        } else if (typeof window !== 'undefined') {
          localStorage.removeItem('admin_remember');
          localStorage.removeItem('admin_email');
          localStorage.removeItem('admin_password');
        }
      } catch (e) {
        // ignore storage errors
        console.warn('Could not persist credentials', e);
      }

      router.push("/admin/dashboard");
    } catch (error) {
      setError("Ocorreu um erro ao fazer login");
      setIsLoading(false);
    }
  };

  // Forgot password modal state
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotLoading, setForgotLoading] = useState(false);
  const [forgotResult, setForgotResult] = useState<string | null>(null);
  const [devKey, setDevKey] = useState("");

  async function handleForgot(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!forgotEmail) return setForgotResult("Informe o email");
    setForgotLoading(true);
    setForgotResult(null);
    try {
      // generate a temporary password
      const temp = Math.random().toString(36).slice(-10) + "A1";
      const body: any = { email: forgotEmail, password: temp };
      if (devKey) body.key = devKey;
      const res = await fetch('/api/dev/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (json?.ok) {
        setForgotResult(`Senha temporária: ${temp} -- use para entrar e altere a senha em seguida.`);
      } else {
        setForgotResult(json?.error || 'Erro ao redefinir senha');
      }
    } catch (err) {
      console.error(err);
      setForgotResult('Erro ao redefinir senha');
    } finally {
      setForgotLoading(false);
    }
  }

  useEffect(() => {
    // on mount, load saved credentials if present
    if (typeof window === 'undefined') return;
    try {
      const remember = localStorage.getItem('admin_remember');
      if (remember === '1') {
        const dec = (s: string | null) => {
          if (!s) return '';
          try { return decodeURIComponent(escape(window.atob(s))); } catch { try { return window.atob(s); } catch { return ''; } }
        };
        const e = dec(localStorage.getItem('admin_email'));
        const p = dec(localStorage.getItem('admin_password'));
        if (e) setEmail(e);
        if (p) setPassword(p);
        setRememberMe(true);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="bg-blue-600 p-8 text-center">
          <Link href="/" className="inline-block">
            <LogoFull className="text-white" size="lg" />
          </Link>
          <h1 className="text-xl font-bold text-white mt-2">Área Administrativa</h1>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">Login</h2>
          
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center text-red-800">
              <AlertCircle className="h-5 w-5 mr-2 text-red-500" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email
              </label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@solarpulse.com.br"
                required
                className="w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                Senha
              </label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(checked === true)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">
                  Lembrar-me
                </label>
              </div>

              <div className="text-sm">
                <button type="button" onClick={() => { setForgotOpen(true); setForgotEmail(email); }} className="text-blue-600 hover:text-blue-500">
                  Esqueceu a senha?
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2"
            >
              {isLoading ? "Entrando..." : "Entrar"}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-blue-600 hover:text-blue-500">
              Voltar para o site principal
            </Link>
          </div>
        </div>
      </div>
      {forgotOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded shadow max-w-md w-full p-6">
            <h3 className="text-lg font-medium mb-2">Redefinir senha (desenvolvimento)</h3>
            <p className="text-sm text-gray-600 mb-4">Este endpoint funciona apenas em ambiente de desenvolvimento. Informe o email e clique em "Redefinir" para gerar uma senha temporária.</p>

            <form onSubmit={(e) => { e.preventDefault(); handleForgot(); }} className="space-y-3">
              <div>
                <label className="block text-sm text-gray-700">Email</label>
                <Input value={forgotEmail} onChange={(e) => setForgotEmail(e.target.value)} required />
              </div>
              <div>
                <label className="block text-sm text-gray-700">Chave DEV (opcional)</label>
                <Input value={devKey} onChange={(e) => setDevKey(e.target.value)} placeholder="Se seu ambiente requer chave, cole aqui" />
              </div>

              {forgotResult && (
                <div className="p-3 bg-gray-50 rounded text-sm whitespace-pre-wrap">{forgotResult}</div>
              )}

              <div className="flex justify-end gap-2 mt-4">
                <button type="button" onClick={() => { setForgotOpen(false); setForgotResult(null); }} className="px-3 py-1 rounded border">Fechar</button>
                <button type="submit" disabled={forgotLoading} className="px-3 py-1 bg-blue-600 text-white rounded">{forgotLoading ? 'Aguarde...' : 'Redefinir'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}