"use client"

import { Button } from "@/components/ui/button"
import { LogoText } from "@/components/logo"
import Link from "next/link"
import { useSession, signOut } from "next-auth/react"

export function Header() {
  const { data: session, status } = useSession()
  const user = session?.user

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <Link href="/">
              <LogoText />
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
              Início
            </Link>
            <Link href="/servicos" className="text-sm font-medium hover:text-primary transition-colors">
              Serviços
            </Link>
            <Link href="/sobre" className="text-sm font-medium hover:text-primary transition-colors">
              Sobre Nós
            </Link>
            <Link href="/contato" className="text-sm font-medium hover:text-primary transition-colors">
              Contato
            </Link>
            {user ? (
              <div className="flex items-center gap-3 ml-4">
                <span className="text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{user.name ?? user.email}</span>
                  {user.role ? <span className="ml-1 text-xs">({user.role})</span> : null}
                </span>
                <Button size="sm" variant="outline" onClick={() => signOut({ callbackUrl: "/" })}>
                  Sair
                </Button>
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button size="lg" className="ml-4">
                    Entrar
                  </Button>
                </Link>
                <Link href="/cadastro">
                  <Button size="lg" variant="outline" className="ml-2">
                    Cadastro
                  </Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
