"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useState } from "react"
import { CalculadoraModal } from "./calculadora-modal"

export function HeroSection() {
  const [calculadoraOpen, setCalculadoraOpen] = useState(false)

  const handleSaibaMais = () => {
    const benefitsSection = document.getElementById('beneficios')
    if (benefitsSection) {
      benefitsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/modern-solar-panels-on-rooftop-at-sunset-with-dram.jpg" alt="Painéis solares" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-8 text-balance">
          Energia Solar para o Futuro Sustentável
        </h1>
        <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-12 text-pretty leading-relaxed">
          Transforme a luz do sol em economia real. Soluções completas em energia fotovoltaica para residências e
          empresas.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="text-lg px-8 py-6 h-auto" onClick={() => setCalculadoraOpen(true)}>
            Calcular Economia
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 py-6 h-auto bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
            onClick={handleSaibaMais}
          >
            Saiba Mais
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-bounce" />
        </div>
      </div>

      <CalculadoraModal open={calculadoraOpen} onOpenChange={setCalculadoraOpen} />
    </section>
  )
}
