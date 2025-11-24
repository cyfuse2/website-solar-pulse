import { Zap, TrendingDown, Leaf, Shield } from "lucide-react"

const benefits = [
  {
    number: "01",
    icon: TrendingDown,
    title: "Economia de até 95%",
    description: "Reduza drasticamente sua conta de energia elétrica com geração própria de energia limpa e renovável.",
  },
  {
    number: "02",
    icon: Leaf,
    title: "Sustentabilidade",
    description: "Contribua para um planeta mais verde reduzindo sua pegada de carbono e emissões de CO₂.",
  },
  {
    number: "03",
    icon: Zap,
    title: "Valorização do Imóvel",
    description: "Imóveis com energia solar valorizam até 30% no mercado imobiliário.",
  },
  {
    number: "04",
    icon: Shield,
    title: "Garantia de 25 Anos",
    description: "Painéis solares de alta qualidade com garantia estendida e manutenção mínima.",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">
            Por que escolher energia solar?
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Invista no futuro com tecnologia limpa, econômica e sustentável
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.number} className="group">
              <div className="mb-6">
                <span className="text-7xl font-bold text-muted-foreground/20 group-hover:text-primary/30 transition-colors">
                  {benefit.number}
                </span>
              </div>
              <benefit.icon className="h-12 w-12 text-primary mb-6" />
              <h3 className="text-2xl font-bold mb-4 text-balance">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-pretty">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
