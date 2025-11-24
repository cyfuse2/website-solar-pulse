"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check } from "lucide-react"

const products = [
  {
    name: "Residencial",
    description: "Ideal para casas e apartamentos",
    image: "/images/sectors/residential-sector.png",
    features: [
      "Painéis de alta eficiência",
      "Instalação completa",
      "Monitoramento em tempo real",
      "Garantia de 25 anos",
    ],
  },
  {
    name: "Comercial",
    description: "Soluções para empresas e indústrias",
    image: "/commercial-building-with-large-solar-panel-install.jpg",
    features: [
      "Projetos personalizados",
      "Alta capacidade de geração",
      "ROI em até 5 anos",
      "Suporte técnico dedicado",
    ],
  },
  {
    name: "Rural",
    description: "Energia para propriedades rurais",
    image: "/solar-panels-in-rural-farm-setting.jpg",
    features: [
      "Sistemas off-grid disponíveis",
      "Bombeamento solar",
      "Autonomia energética",
      "Resistente a intempéries",
    ],
  },
]

export function ProductsSection() {
  const handleSolicitarOrcamento = () => {
    const contatoSection = document.getElementById('contato')
    if (contatoSection) {
      contatoSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="produtos" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Soluções para cada necessidade
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Sistemas fotovoltaicos completos e personalizados
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.name} className="overflow-hidden group hover:shadow-xl transition-shadow">
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-8">
                <h3 className="text-3xl font-bold mb-2">{product.name}</h3>
                <p className="text-muted-foreground mb-6">{product.description}</p>

                <ul className="space-y-3 mb-8">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full" size="lg" onClick={handleSolicitarOrcamento}>
                  Solicitar Orçamento
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
