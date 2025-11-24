import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, History, Users, Shield, FileText, Scale, Award, Zap, Heart } from "lucide-react"

const values = [
  {
    icon: Award,
    title: "Excelência",
    description: "Comprometidos com a mais alta qualidade em cada projeto"
  },
  {
    icon: Zap,
    title: "Inovação",
    description: "Utilizamos as tecnologias mais avançadas do mercado"
  },
  {
    icon: Heart,
    title: "Sustentabilidade",
    description: "Compromisso com o futuro do planeta e das próximas gerações"
  }
]

const team = [
  {
    name: "João Silva",
    role: "CEO & Fundador",
    description: "Engenheiro Elétrico com 15 anos de experiência"
  },
  {
    name: "Maria Santos",
    role: "Diretora Técnica",
    description: "Especialista em Sistemas Fotovoltaicos"
  },
  {
    name: "Pedro Costa",
    role: "Gerente de Projetos",
    description: "Coordenador de mais de 500 instalações"
  }
]

export default function SobrePage() {
  return (
    <main className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary via-primary/95 to-primary/90 text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:32px_32px]" />
        <div className="container mx-auto px-6 lg:px-12 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-balance">
              Sobre a Solar Pulse
            </h1>
            <p className="text-xl md:text-2xl opacity-90 leading-relaxed text-pretty">
              Transformando o futuro da energia com soluções solares inovadoras e sustentáveis
            </p>
          </div>
        </div>
      </section>

      {/* Mission, History, Team */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto space-y-16">
            
            {/* Nossa Missão */}
            <Card className="border-none shadow-xl overflow-hidden">
              <CardContent className="p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">Nossa Missão</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Na Solar Pulse, nossa missão é transformar o acesso à energia solar, tornando-a mais acessível, 
                  eficiente e sustentável para todos. Acreditamos que a energia solar é o futuro e estamos 
                  comprometidos em liderar essa transição energética.
                </p>
              </CardContent>
            </Card>

            {/* Nossa História */}
            <Card className="border-none shadow-xl overflow-hidden">
              <CardContent className="p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                    <History className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">Nossa História</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Fundada em 2018, a Solar Pulse nasceu da visão de um grupo de engenheiros e empreendedores 
                  apaixonados por energia renovável. Começamos como uma pequena startup e hoje somos referência 
                  no mercado de energia solar, com projetos implementados em todo o país.
                </p>
              </CardContent>
            </Card>

            {/* Nossos Valores */}
            <div>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossos Valores</h2>
                <p className="text-lg text-muted-foreground">Os pilares que guiam nosso trabalho</p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {values.map((value, index) => {
                  const Icon = value.icon
                  return (
                    <Card key={index} className="border-none shadow-lg hover:shadow-xl transition-shadow">
                      <CardContent className="p-6 text-center">
                        <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                          <Icon className="h-7 w-7 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">{value.title}</h3>
                        <p className="text-muted-foreground">{value.description}</p>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>

            {/* Nossa Equipe */}
            <Card className="border-none shadow-xl overflow-hidden">
              <CardContent className="p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">Nossa Equipe</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                  Nossa equipe é formada por profissionais altamente qualificados, incluindo engenheiros, 
                  técnicos, consultores e especialistas em energia solar. Todos compartilham a mesma paixão 
                  por energia limpa e o compromisso com a excelência em cada projeto.
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                  {team.map((member, index) => (
                    <div key={index} className="text-center">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 mx-auto mb-4 flex items-center justify-center">
                        <Users className="h-16 w-16 text-primary/40" />
                      </div>
                      <h3 className="text-lg font-bold mb-1">{member.name}</h3>
                      <p className="text-sm text-primary font-medium mb-2">{member.role}</p>
                      <p className="text-sm text-muted-foreground">{member.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      {/* Legal Sections */}
      <section className="py-24 lg:py-32 bg-muted/30">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-5xl mx-auto space-y-12">
            
            {/* Política de Privacidade */}
            <Card id="politica-privacidade" className="border-none shadow-xl">
              <CardContent className="p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">Política de Privacidade</h2>
                </div>
                
                <div className="space-y-6 text-muted-foreground">
                  <p className="text-lg leading-relaxed">
                    A Solar Pulse respeita a privacidade de seus clientes e visitantes. Esta política 
                    descreve como coletamos, usamos e protegemos suas informações pessoais.
                  </p>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Coleta de Informações</h3>
                    <p className="leading-relaxed">
                      Coletamos informações quando você solicita um orçamento, preenche um formulário de 
                      contato ou se cadastra em nosso site. As informações coletadas incluem nome, email, 
                      telefone e endereço.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Uso das Informações</h3>
                    <p className="leading-relaxed">
                      Utilizamos suas informações para processar solicitações, melhorar nossos serviços, 
                      enviar informações sobre produtos e serviços relevantes, e manter contato com você.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Proteção de Dados</h3>
                    <p className="leading-relaxed">
                      Implementamos medidas de segurança adequadas para proteger suas informações pessoais 
                      contra acesso não autorizado, alteração, divulgação ou destruição.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Compartilhamento de Informações</h3>
                    <p className="leading-relaxed">
                      Não vendemos, trocamos ou transferimos suas informações pessoais para terceiros sem 
                      seu consentimento, exceto quando necessário para fornecer nossos serviços ou quando 
                      exigido por lei.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Termos de Uso */}
            <Card id="termos-uso" className="border-none shadow-xl">
              <CardContent className="p-8 lg:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                    <FileText className="h-8 w-8 text-primary" />
                  </div>
                  <h2 className="text-3xl md:text-4xl font-bold">Termos de Uso</h2>
                </div>
                
                <div className="space-y-6 text-muted-foreground">
                  <p className="text-lg leading-relaxed">
                    Ao utilizar o site da Solar Pulse, você concorda com os seguintes termos e condições:
                  </p>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Uso do Site</h3>
                    <p className="leading-relaxed">
                      Este site é fornecido para fins informativos e comerciais. Você concorda em usar o 
                      site apenas para propósitos legais e de maneira que não infrinja os direitos de 
                      terceiros ou restrinja o uso do site por outras pessoas.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Propriedade Intelectual</h3>
                    <p className="leading-relaxed">
                      Todo o conteúdo deste site, incluindo textos, imagens, logotipos e design, é de 
                      propriedade da Solar Pulse e está protegido por leis de direitos autorais e 
                      propriedade intelectual.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Garantias e Responsabilidades</h3>
                    <p className="leading-relaxed">
                      Todos os nossos produtos e serviços são oferecidos com garantia. Os detalhes 
                      específicos de cada garantia serão fornecidos no momento da contratação. A Solar Pulse 
                      não se responsabiliza por danos indiretos ou consequenciais.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Modificações</h3>
                    <p className="leading-relaxed">
                      Reservamos o direito de modificar estes termos a qualquer momento. As alterações 
                      entrarão em vigor imediatamente após sua publicação no site.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3">Contato</h3>
                    <p className="leading-relaxed">
                      Para questões sobre esta política ou termos de uso, entre em contato conosco através 
                      da página de contato ou pelo email: contato@solarpulse.com.br
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}