"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

interface CalculadoraModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CalculadoraModal({ open, onOpenChange }: CalculadoraModalProps) {
  const [valorConta, setValorConta] = useState("500")
  const [areaDisponivel, setAreaDisponivel] = useState([50])
  const [resultado, setResultado] = useState<{
    economiaAnual: number
    economia25Anos: number
    paineis: number
    potencia: number
  } | null>(null)

  const calcular = () => {
    const valor = parseFloat(valorConta) || 0
    const area = areaDisponivel[0]

    // Cálculos simplificados de economia
    const economiaAnual = valor * 12 * 0.95 // 95% de economia
    const economia25Anos = economiaAnual * 25
    const paineis = Math.ceil(area / 2) // ~2m² por painel
    const potencia = paineis * 0.55 // 550W por painel

    setResultado({
      economiaAnual,
      economia25Anos,
      paineis,
      potencia,
    })
  }

  const handleSolicitarOrcamento = () => {
    // Redirecionar para página de contato ou abrir modal de orçamento
    onOpenChange(false)
    const contatoSection = document.getElementById('contato')
    if (contatoSection) {
      contatoSection.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.location.href = '/contato'
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">Calculadora de Economia Solar</DialogTitle>
          <DialogDescription>
            Calcule quanto você pode economizar com energia solar
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="valor-conta">Valor médio da sua conta de energia (R$)</Label>
            <Input
              id="valor-conta"
              type="number"
              value={valorConta}
              onChange={(e) => setValorConta(e.target.value)}
              placeholder="500"
            />
          </div>

          <div className="space-y-2">
            <Label>Área disponível para instalação (m²): {areaDisponivel[0]}m²</Label>
            <Slider
              value={areaDisponivel}
              onValueChange={setAreaDisponivel}
              min={10}
              max={200}
              step={5}
              className="py-4"
            />
          </div>

          <Button onClick={calcular} className="w-full" size="lg">
            Calcular Economia
          </Button>

          {resultado && (
            <div className="bg-muted rounded-lg p-6 space-y-4">
              <h3 className="font-semibold text-lg mb-4">Resultados da Simulação</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Economia Anual</p>
                  <p className="text-2xl font-bold text-green-600">
                    R$ {resultado.economiaAnual.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Economia em 25 anos</p>
                  <p className="text-2xl font-bold text-green-600">
                    R$ {resultado.economia25Anos.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
                
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Painéis Necessários</p>
                  <p className="text-xl font-semibold">{resultado.paineis} unidades</p>
                </div>
                
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">Potência Total</p>
                  <p className="text-xl font-semibold">{resultado.potencia.toFixed(2)} kWp</p>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Button onClick={handleSolicitarOrcamento} className="w-full" variant="default">
                  Solicitar Orçamento Detalhado
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
