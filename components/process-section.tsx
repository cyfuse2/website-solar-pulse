const steps = [
  {
    number: "01",
    title: "Análise e Projeto",
    description: "Avaliamos seu consumo energético e projetamos o sistema ideal para suas necessidades.",
  },
  {
    number: "02",
    title: "Aprovação e Documentação",
    description: "Cuidamos de toda a documentação e aprovação junto à concessionária de energia.",
  },
  {
    number: "03",
    title: "Instalação Profissional",
    description: "Nossa equipe técnica realiza a instalação completa com os mais altos padrões de qualidade.",
  },
  {
    number: "04",
    title: "Ativação e Monitoramento",
    description: "Sistema ativado e conectado à rede com monitoramento em tempo real via aplicativo.",
  },
]

export function ProcessSection() {
  return (
    <section id="processo" className="py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8 text-balance">
              Como funciona o processo
            </h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed text-pretty">
              Do projeto à ativação, cuidamos de tudo para você começar a economizar o quanto antes.
            </p>

            <div className="space-y-12">
              {steps.map((step) => (
                <div key={step.number} className="flex gap-6">
                  <div className="shrink-0">
                    <span className="text-5xl font-bold text-primary">{step.number}</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[3/4] rounded-lg overflow-hidden">
              <img
                src="/technician-installing-solar-panels-on-roof-profess.jpg"
                alt="Instalação de painéis solares"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground p-8 rounded-lg shadow-xl">
              <div className="text-5xl font-bold mb-2">15+</div>
              <div className="text-lg">Anos de experiência</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
