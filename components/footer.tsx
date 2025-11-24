"use client"

import { Logo } from "@/components/logo"

export function Footer() {
  const scrollToProdutos = () => {
    const produtosSection = document.getElementById('produtos')
    if (produtosSection) {
      produtosSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Logo size="sm" variant="white" />
              <span className="text-xl font-bold">Solar Pulse</span>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">Energia solar de qualidade para um futuro sustentável.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Produtos</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <button onClick={scrollToProdutos} className="hover:opacity-100 transition-opacity">
                  Residencial
                </button>
              </li>
              <li>
                <button onClick={scrollToProdutos} className="hover:opacity-100 transition-opacity">
                  Comercial
                </button>
              </li>
              <li>
                <button onClick={scrollToProdutos} className="hover:opacity-100 transition-opacity">
                  Rural
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Empresa</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="/sobre" className="hover:opacity-100 transition-opacity">
                  Sobre Nós
                </a>
              </li>
              <li>
                <a href="/sobre" className="hover:opacity-100 transition-opacity">
                  Blog
                </a>
              </li>
              <li>
                <a href="/contato" className="hover:opacity-100 transition-opacity">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm opacity-80">
              <li>
                <a href="/sobre#politica-privacidade" className="hover:opacity-100 transition-opacity">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="/sobre#termos-uso" className="hover:opacity-100 transition-opacity">
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
          <p>&copy; 2025 SolarTech. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
