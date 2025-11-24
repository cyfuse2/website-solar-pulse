"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, Mail, MapPin } from "lucide-react"
import { useState } from "react"

export function CTASection() {
  const [email, setEmail] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email) {
      setMessage({ type: 'error', text: 'Por favor, insira seu e-mail' })
      return
    }

    setLoading(true)
    setMessage(null)

    try {
      console.log('Enviando solicitação de orçamento:', email)
      
      const response = await fetch('/api/admin/quotes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      console.log('Response status:', response.status)

      if (response.ok) {
        const data = await response.json()
        console.log('Orçamento salvo:', data)
        setMessage({ type: 'success', text: 'Solicitação enviada com sucesso! Entraremos em contato em breve.' })
        setEmail('')
      } else {
        let errorMessage = 'Erro ao enviar solicitação. Tente novamente.'
        try {
          const error = await response.json()
          console.error('Erro ao salvar orçamento:', error)
          errorMessage = error.error || errorMessage
        } catch (e) {
          console.error('Erro ao processar resposta:', e)
        }
        setMessage({ type: 'error', text: errorMessage })
      }
    } catch (error) {
      console.error('Erro ao enviar solicitação:', error)
      setMessage({ type: 'error', text: 'Erro ao enviar solicitação. Tente novamente.' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contato" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-balance">Pronto para economizar?</h2>
          <p className="text-xl mb-12 opacity-90 leading-relaxed text-pretty">
            Solicite um orçamento gratuito e descubra quanto você pode economizar com energia solar
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-12">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 mb-4">
              <Input
                type="email"
                placeholder="Seu melhor e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                className="flex-1 bg-white/20 border-white/30 text-white placeholder:text-white/60 h-14 text-lg disabled:opacity-50"
              />
              <Button 
                type="submit" 
                size="lg" 
                variant="secondary" 
                className="h-14 px-8 text-lg"
                disabled={loading}
              >
                {loading ? 'Enviando...' : 'Solicitar Orçamento'}
              </Button>
            </form>
            {message && (
              <div className={`text-center p-4 rounded-lg ${
                message.type === 'success' 
                  ? 'bg-green-500/20 text-green-100' 
                  : 'bg-red-500/20 text-red-100'
              }`}>
                {message.text}
              </div>
            )}
          </div>

          <div className="grid md:grid-cols-3 gap-8 text-left">
            <div className="flex items-start gap-4">
              <Phone className="h-6 w-6 shrink-0 mt-1" />
              <div>
                <div className="font-semibold mb-1">Telefone</div>
                <div className="opacity-90">(11) 9999-9999</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="h-6 w-6 shrink-0 mt-1" />
              <div>
                <div className="font-semibold mb-1">E-mail</div>
                <div className="opacity-90">contato@solartech.com.br</div>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 shrink-0 mt-1" />
              <div>
                <div className="font-semibold mb-1">Endereço</div>
                <div className="opacity-90">São Paulo, SP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
