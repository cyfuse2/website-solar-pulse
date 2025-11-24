"use client";

import { useEffect, useState } from "react";
import { signIn, getSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { AlertCircle } from "lucide-react";
import { LogoFull } from "@/components/logo";

type LoginMode = "site" | "admin";

export default function UnifiedLoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<LoginMode>("site");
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

      // Buscar sessão para validar papel
      const session = await getSession();
      const role = session?.user?.role ?? "";

      if (mode === "admin") {
        if (role !== "admin") {
          setError("Você não tem permissão de administrador.");
          setIsLoading(false);
          return;
        }
        // Persistir credenciais somente para admin se solicitado
        try {
          if (rememberMe && typeof window !== "undefined") {
            const enc = (s: string) => {
              try { return window.btoa(unescape(encodeURIComponent(s))); } catch { return window.btoa(s); }
            };
            localStorage.setItem("admin_remember", "1");
            localStorage.setItem("admin_email", enc(email));
            localStorage.setItem("admin_password", enc(password));
          } else if (typeof window !== "undefined") {
            localStorage.removeItem("admin_remember");
            localStorage.removeItem("admin_email");
            localStorage.removeItem("admin_password");
          }
        } catch (_) {
          // ignore storage errors
        }
        router.replace("/admin/dashboard");
        router.refresh();
      } else {
        // Usuário do site: redireciona para a home (ou área do cliente quando existir)
        // Persistir credenciais para usuário do site, se solicitado
        try {
          if (rememberMe && typeof window !== "undefined") {
            const enc = (s: string) => {
              try { return window.btoa(unescape(encodeURIComponent(s))); } catch { return window.btoa(s); }
            };
            localStorage.setItem("site_remember", "1");
            localStorage.setItem("site_email", enc(email));
            localStorage.setItem("site_password", enc(password));
          } else if (typeof window !== "undefined") {
            localStorage.removeItem("site_remember");
            localStorage.removeItem("site_email");
            localStorage.removeItem("site_password");
          }
        } catch (_) {
          // ignore storage errors
        }
        router.replace("/");
        router.refresh();
      }
    } catch (error) {
      setError("Ocorreu um erro ao fazer login");
    } finally {
      setIsLoading(false);
    }
  };

  // Carregar credenciais salvas conforme o modo selecionado
  useEffect(() => {
    try {
      if (typeof window === "undefined") return;
      const dec = (s: string) => {
        try { return decodeURIComponent(escape(window.atob(s))); } catch { return window.atob(s); }
      };

      if (mode === "admin") {
        const remember = localStorage.getItem("admin_remember");
        if (remember === "1") {
          const se = localStorage.getItem("admin_email");
          const sp = localStorage.getItem("admin_password");
          setEmail(se ? dec(se) : "");
          setPassword(sp ? dec(sp) : "");
          setRememberMe(true);
        } else {
          setEmail("");
          setPassword("");
          setRememberMe(false);
        }
      } else {
        const remember = localStorage.getItem("site_remember");
        if (remember === "1") {
          const se = localStorage.getItem("site_email");
          const sp = localStorage.getItem("site_password");
          setEmail(se ? dec(se) : "");
          setPassword(sp ? dec(sp) : "");
          setRememberMe(true);
        } else {
          setEmail("");
          setPassword("");
          setRememberMe(false);
        }
      }
    } catch (_) {
      // ignore storage errors
    }
  }, [mode]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="bg-blue-600 p-8 text-center">
          <Link href="/" className="inline-block">
            <LogoFull className="text-white" size="lg" />
          </Link>
          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-black/80 text-white px-3 py-1 text-xs">
            {mode === "admin" ? "Área Administrativa" : "Área do Site"}
          </div>
        </div>

        <div className="p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">Login</h2>
            <div className="flex rounded-md overflow-hidden border">
              <button
                type="button"
                className={`px-3 py-1 text-sm ${mode === "site" ? "bg-blue-50 text-blue-700" : "bg-white text-gray-700"}`}
                onClick={() => setMode("site")}
              >
                Usuário do Site
              </button>
              <button
                type="button"
                className={`px-3 py-1 text-sm ${mode === "admin" ? "bg-blue-50 text-blue-700" : "bg-white text-gray-700"}`}
                onClick={() => setMode("admin")}
              >
                Administrador
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-center text-red-800">
              <AlertCircle className="h-5 w-5 mr-2" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <Input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="mt-1"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Senha</label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="mt-1"
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" checked={rememberMe} onCheckedChange={(v) => setRememberMe(!!v)} />
                <label htmlFor="remember" className="text-sm text-gray-700">Lembrar-me</label>
              </div>
              <Link href="/auth/reset" className="text-sm text-blue-600 hover:underline">Esqueceu a senha?</Link>
            </div>

            <Button type="submit" disabled={isLoading} className="w-full bg-blue-600 hover:bg-blue-700">
              {isLoading ? "Entrando..." : "Entrar"}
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