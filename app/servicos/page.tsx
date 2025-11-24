"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, Wrench, Building2, Tractor, Lightbulb, Sparkles } from "lucide-react"

const services = [
  {
    icon: Building2,
    title: "Instalação Residencial",
    description: "Sistemas fotovoltaicos personalizados para residências, reduzindo sua conta de energia e aumentando o valor do seu imóvel.",
    image: "/images/sectors/residential-sector.png",
    features: [
      "Projeto personalizado",
      "Instalação profissional",
      "Monitoramento remoto",
      "Garantia de 25 anos"
    ]
  },
  {
    icon: Building2,
    title: "Instalação Comercial",
    description: "Soluções para empresas que desejam reduzir custos operacionais e demonstrar compromisso com sustentabilidade.",
    image: "/commercial-building-with-large-solar-panel-install.jpg",
    features: [
      "Alta capacidade",
      "ROI em até 5 anos",
      "Redução de custos",
      "Sustentabilidade"
    ]
  },
  {
    icon: Tractor,
    title: "Instalação Rural",
    description: "Sistemas adaptados para propriedades rurais, garantindo autonomia energética e redução de custos.",
    image: "/solar-panels-in-rural-farm-setting.jpg",
    features: [
      "Sistemas off-grid",
      "Bombeamento solar",
      "Autonomia total",
      "Resistente"
    ]
  },
  {
    icon: Wrench,
    title: "Manutenção de Sistemas",
    description: "Serviços de manutenção preventiva e corretiva para garantir o máximo desempenho do seu sistema solar.",
    image: "/technician-installing-solar-panels-on-roof-profess.jpg",
    features: [
      "Manutenção preventiva",
      "Suporte técnico",
      "Limpeza de painéis",
      "Otimização"
    ]
  },
  {
    icon: Lightbulb,
    title: "Consultoria Energética",
    description: "Análise completa do seu consumo energético e desenvolvimento de estratégias para otimização e economia.",
    image: "/placeholder.svg",
    features: [
      "Análise detalhada",
      "Relatórios completos",
      "Estratégias personalizadas",
      "Acompanhamento"
    ]
  },
  {
    icon: Sparkles,
    title: "Projetos Especiais",
    description: "Desenvolvimento de soluções customizadas para necessidades específicas e projetos de grande escala.",
    image: "/placeholder.svg",
    features: [
      "Soluções sob medida",
      "Grande escala",
      "Tecnologia avançada",
      "Suporte dedicado"
    ]
  }
]

export default function ServicosPage() {
  const handleSolicitarOrcamento = () => {
    const contatoSection = document.getElementById('cta-section')
    if (contatoSection) {
      contatoSection.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = '/#contato'
    }
  }

  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:32px_32px]" />
        <div className="container mx-auto px-6 lg:px-12 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">
              Nossos Serviços
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed text-pretty">
              Soluções completas em energia solar para residências, empresas e propriedades rurais
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="overflow-hidden group hover:shadow-2xl transition-all duration-300">
                  <div className="aspect-[16/9] overflow-hidden bg-muted">
                    <img
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-2xl font-bold">{service.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button 
                      className="w-full" 
                      size="lg"
                      onClick={handleSolicitarOrcamento}
                    >
                      Solicitar Orçamento
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta-section" className="py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
              Pronto para começar?
            </h2>
            <p className="text-xl mb-8 opacity-90 leading-relaxed text-pretty">
              Entre em contato conosco e descubra como podemos ajudar você a economizar com energia solar
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary" 
                className="text-lg h-14 px-8"
                onClick={() => window.location.href = '/contato'}
              >
                Falar com Especialista
              </Button>
              <Button 
                size="lg" 
                variant="secondary" 
                className="text-lg h-14 px-8"
                onClick={() => window.location.href = '/#beneficios'}
              >
                Ver Benefícios
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}