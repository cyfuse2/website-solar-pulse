"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
}

const knowledgeBase = [
  {
    keywords: ["oi", "olá", "ola", "hey", "opa", "e ai", "eai", "alo", "alô"],
    response: "Olá! 👋 Bem-vindo à Solar Pulse! Como posso ajudá-lo hoje?",
  },
  {
    keywords: ["bom dia", "bomdia", "bom-dia"],
    response: "Bom dia! ☀️ Como posso ajudá-lo com energia solar hoje?",
  },
  {
    keywords: ["boa tarde", "boatarde", "boa-tarde"],
    response: "Boa tarde! ☀️ Como posso ajudá-lo com energia solar hoje?",
  },
  {
    keywords: ["boa noite", "boanoite", "boa-noite"],
    response: "Boa noite! 🌙 Como posso ajudá-lo?",
  },
  {
    keywords: ["preço", "preco", "valor", "custo", "quanto custa", "quanto fica", "quanto sai", "quanto é", "quanto e", "preços", "precos", "valores", "custos", "investimento", "gasto", "sai caro", "é caro", "e caro", "barato", "caro"],
    response: "Nossos preços variam de acordo com o tamanho do sistema e suas necessidades. Um sistema residencial básico começa em torno de R$ 15.000. Clique em 'Solicitar Orçamento' para receber uma proposta personalizada! 💰",
  },
  {
    keywords: ["orçamento", "orcamento", "cotação", "cotacao", "proposta", "simulação", "simulacao", "simular", "calcular", "quero orçamento", "quero orcamento", "pedir orçamento", "pedir orcamento", "solicitar orçamento", "solicitar orcamento"],
    response: "Para solicitar um orçamento, clique no botão 'Solicitar Orçamento' no topo da página ou role até o final. Faremos uma análise completa e gratuita! 📊",
  },
  {
    keywords: ["instalação", "instalacao", "instalar", "como instala", "prazo de instalação", "prazo de instalacao", "montar", "montagem", "colocar", "processo", "procedimento", "como funciona instalação", "como funciona instalacao"],
    response: "Nosso processo de instalação é rápido e profissional! 🔧\n\n1️⃣ Visita técnica e projeto\n2️⃣ Aprovação na concessionária (30-60 dias)\n3️⃣ Instalação física (1-3 dias)\n4️⃣ Ativação do sistema\n\nTotal: de 45 a 90 dias do início ao fim! ⚡",
  },
  {
    keywords: ["economia", "economiza", "economizar", "quanto economizo", "desconto", "redução", "reducao", "reduzir", "diminuir", "baixar conta", "conta de luz", "vou economizar", "vou economizar quanto", "economia mensal", "economia anual", "vale a pena"],
    response: "Com energia solar você pode economizar até 95% na conta de luz! 💡\n\n📊 Exemplo prático:\n• Conta de R$ 500/mês\n• Economia: R$ 400-475/mês\n• Economia anual: R$ 4.800-5.700\n\nO investimento se paga em média de 4 a 6 anos!",
  },
  {
    keywords: ["financiamento", "financiar", "parcelamento", "parcela", "crédito", "credito", "parcelar", "cartão", "cartao", "boleto", "consórcio", "consorcio", "leasing", "pode parcelar", "posso parcelar", "aceita cartão", "aceita cartao", "como pagar"],
    response: "Sim! Oferecemos diversas opções de financiamento! 💳\n\n✅ Financiamento bancário\n✅ Parcelamento direto\n✅ Consórcio\n✅ Leasing\n\nTaxas especiais e prazos de até 120 meses. Entre em contato para simular!",
  },
  {
    keywords: ["garantia", "durabilidade", "vida útil", "vida util", "dura quanto tempo", "duração", "duracao", "quanto tempo dura", "resistência", "resistencia", "quebra", "estraga", "confiável", "confiavel"],
    response: "Garantias completas para sua tranquilidade! ✅\n\n🔹 Painéis: 25 anos de garantia\n🔹 Inversores: 5-10 anos\n🔹 Estruturas: 10 anos\n🔹 Instalação: 5 anos\n\nVida útil dos painéis: 30-40 anos!",
  },
  {
    keywords: ["contato", "falar", "atendimento", "ligar", "entrar em contato", "fale conosco", "como falo", "conversar", "atender", "suporte"],
    response: "Entre em contato conosco! 📞\n\n📱 Telefone: (11) 9999-9999\n📧 Email: contato@solartech.com.br\n📍 Endereço: São Paulo, SP\n🕐 Horário: Seg-Sex 8h-18h, Sáb 9h-13h",
  },
  {
    keywords: ["telefone", "fone", "numero", "número", "whatsapp", "zap", "celular", "ligar"],
    response: "Nosso telefone é (11) 9999-9999 📱\n\nLigue agora mesmo ou chame no WhatsApp!",
  },
  {
    keywords: ["email", "e-mail", "correio eletrônico", "correio eletronico", "mail", "endereço eletrônico", "endereco eletronico"],
    response: "Nosso email é contato@solartech.com.br 📧\n\nEnvie sua dúvida que respondemos em até 24h!",
  },
  {
    keywords: ["endereço", "endereco", "localização", "localizacao", "onde fica", "aonde fica", "onde são", "onde estão", "onde estao", "local", "lugar"],
    response: "Estamos localizados em São Paulo, SP! 📍\n\nEntre em contato para agendar uma visita ao nosso showroom!",
  },
  {
    keywords: ["horário", "horario", "funcionamento", "abre", "fecha", "atende", "aberto", "funcionando", "que horas"],
    response: "Nosso horário de atendimento: 🕐\n\n📅 Segunda a Sexta: 8h às 18h\n📅 Sábado: 9h às 13h\n📅 Domingo: Fechado\n\nEstamos sempre disponíveis online!",
  },
  {
    keywords: ["produto", "produtos", "equipamento", "equipamentos", "o que vendem", "o que oferece", "o que tem", "tipos", "modelos", "marca", "marcas"],
    response: "Nossos produtos de alta qualidade! ⚡\n\n🔸 Painéis Solares Fotovoltaicos\n🔸 Inversores\n🔸 Estruturas de Fixação\n🔸 Baterias para Armazenamento\n🔸 Sistemas de Monitoramento\n🔸 String Box e Proteções",
  },
  {
    keywords: ["bateria", "baterias", "armazenamento", "backup", "reserva", "noite", "sem luz", "falta de luz", "queda de energia", "energia noturna"],
    response: "Sim! Oferecemos sistemas com baterias! 🔋\n\n✅ Ideal para áreas com quedas de energia\n✅ Uso noturno da energia armazenada\n✅ Independência total da rede\n✅ Tecnologia Lithium-Ion\n\nPerfeito para ter energia 24h!",
  },
  {
    keywords: ["manutenção", "manutencao", "limpeza", "cuidado", "limpar", "manutenções", "manutencoes", "cuidar", "conservar", "manter", "dar manutenção", "dar manutencao"],
    response: "A manutenção é super simples! 🧹\n\n✅ Limpeza: a cada 6 meses\n✅ Inspeção anual recomendada\n✅ Chuva ajuda na limpeza natural\n✅ Sem peças móveis = pouco desgaste\n\nOferecemos planos de manutenção preventiva!",
  },
  {
    keywords: ["prazo", "demora", "tempo", "rapidez", "quanto tempo", "leva quanto tempo", "demora quanto", "em quanto tempo", "rápido", "rapido"],
    response: "Cronograma completo do projeto: ⏱️\n\n1️⃣ Visita técnica: 1-2 dias\n2️⃣ Projeto e documentação: 5-10 dias\n3️⃣ Aprovação concessionária: 30-60 dias\n4️⃣ Instalação física: 1-3 dias\n5️⃣ Vistoria e ativação: 5-10 dias\n\nTotal: 45 a 90 dias em média!",
  },
  {
    keywords: ["payback", "retorno", "quanto tempo paga", "recuperar investimento", "roi", "retorno investimento", "se paga", "compensa", "compensar", "quando se paga"],
    response: "Retorno do Investimento (Payback): 💰\n\n📊 Média: 4 a 6 anos\n📊 Economia anual: 15-25% do investimento\n📊 Após payback: 20+ anos de economia pura!\n\nExemplo: Investimento R$ 20mil → Economia R$ 5mil/ano → Payback em 4 anos!",
  },
  {
    keywords: ["residencial", "casa", "residência", "residencia", "apartamento", "condomínio", "condominio", "minha casa", "para casa"],
    response: "Sistemas Residenciais! 🏠\n\n✅ Casas pequenas: 2-3 kWp\n✅ Casas médias: 4-6 kWp\n✅ Casas grandes: 7-10 kWp\n✅ Apartamentos: possível com energia compartilhada\n\nRedução de até 95% na conta de luz!",
  },
  {
    keywords: ["comercial", "empresa", "negócio", "negocio", "escritório", "escritorio", "loja"],
    response: "Sistemas Comerciais! 🏢\n\n✅ Redução de custos operacionais\n✅ Marketing verde e sustentável\n✅ Valorização do imóvel\n✅ Incentivos fiscais\n✅ ROI acelerado\n\nPerfeito para pequenas e grandes empresas!",
  },
  {
    keywords: ["rural", "fazenda", "sítio", "sitio", "campo", "agricultura", "agro"],
    response: "Sistemas Rurais! 🌾\n\n✅ Bombeamento solar de água\n✅ Eletrificação de cercas\n✅ Iluminação de áreas remotas\n✅ Sistemas off-grid\n✅ Irrigação sustentável\n\nEnergia limpa para o agronegócio!",
  },
  {
    keywords: ["industrial", "fábrica", "fabrica", "indústria", "industria", "produção", "producao"],
    response: "Sistemas Industriais! 🏭\n\n✅ Grande porte: 100+ kWp\n✅ Redução massiva de custos\n✅ Geração durante o dia (pico de produção)\n✅ ROI em 3-5 anos\n✅ Créditos de energia\n\nEconomia em escala industrial!",
  },
  {
    keywords: ["como funciona", "funcionamento", "como é", "explica", "tecnologia"],
    response: "Como funciona a Energia Solar Fotovoltaica: ☀️\n\n1️⃣ Painéis captam luz solar\n2️⃣ Células fotovoltaicas geram corrente contínua\n3️⃣ Inversor converte para corrente alternada\n4️⃣ Energia alimenta sua casa/empresa\n5️⃣ Excedente volta para a rede (créditos)\n\nSimples, limpo e eficiente!",
  },
  {
    keywords: ["vantagem", "vantagens", "benefício", "beneficios", "por que solar", "porque solar"],
    response: "Principais Vantagens da Energia Solar! 🌟\n\n✅ Economia de até 95% na conta de luz\n✅ Energia limpa e renovável\n✅ Valorização do imóvel (+20%)\n✅ Baixa manutenção\n✅ Vida útil de 25-30 anos\n✅ Proteção contra aumento de tarifas\n✅ Sustentabilidade ambiental",
  },
  {
    keywords: ["desvantagem", "desvantagens", "problema", "problemas", "ruim"],
    response: "Considerações importantes: 🤔\n\n⚠️ Investimento inicial alto (mas financia)\n⚠️ Depende de área com sol\n⚠️ Não gera à noite (usa créditos)\n⚠️ Aprovação da concessionária leva tempo\n\nMas as vantagens superam em muito! O payback compensa!",
  },
  {
    keywords: ["painel", "painéis", "paineis", "placa", "placas", "módulo", "modulo"],
    response: "Painéis Solares! ☀️\n\n🔹 Tecnologia: Monocristalino (mais eficiente)\n🔹 Potência: 450-550W por painel\n🔹 Eficiência: 20-22%\n🔹 Garantia: 25 anos\n🔹 Resistência: Granizo, vento, chuva\n\nQualidade premium certificada!",
  },
  {
    keywords: ["inversor", "inversores"],
    response: "Inversores Solares! ⚡\n\n🔹 Função: Converter DC em AC\n🔹 Tipos: String, Micro, Híbrido\n🔹 Eficiência: >97%\n🔹 Garantia: 5-10 anos\n🔹 Monitoramento: App em tempo real\n\nCérebro do sistema solar!",
  },
  {
    keywords: ["clima", "chuva", "nublado", "inverno", "tempo"],
    response: "E quando está nublado/chovendo? 🌧️\n\n✅ Painéis funcionam com luz difusa\n✅ Produzem 10-25% em dias nublados\n✅ Sistema de créditos compensa\n✅ Chuva limpa os painéis naturalmente\n\nO Brasil tem sol o ano todo! Mesmo no inverno gera bem!",
  },
  {
    keywords: ["luz", "eletricidade", "energia elétrica", "energia eletrica", "conta de luz"],
    response: "Sobre a Conta de Luz: 💡\n\n✅ Redução de até 95%\n✅ Paga apenas taxa mínima da concessionária\n✅ Créditos de energia por 5 anos\n✅ Proteção contra bandeiras tarifárias\n✅ Previsibilidade de custos\n\nLiberdade energética!",
  },
  {
    keywords: ["ambiente", "sustentabilidade", "ecológico", "ecologico", "verde", "planeta", "co2"],
    response: "Impacto Ambiental Positivo! 🌍\n\n✅ Zero emissão de CO2\n✅ Energia 100% limpa e renovável\n✅ Reduz pegada de carbono\n✅ Não gera poluição sonora\n✅ Recursos naturais preservados\n\nCada sistema evita toneladas de CO2 por ano!",
  },
  {
    keywords: ["certificação", "certificacao", "qualidade", "aprovado", "norma"],
    response: "Certificações e Qualidade! ✅\n\n🏆 INMETRO - Certificado brasileiro\n🏆 IEC 61215 - Padrão internacional\n🏆 Tier 1 - Fabricantes top mundial\n🏆 ISO 9001 - Gestão de qualidade\n\nProdutos certificados e instalação profissional!",
  },
  {
    keywords: ["documentação", "documentacao", "documento", "documentos", "papel", "papelada"],
    response: "Documentação Necessária: 📄\n\n✅ RG e CPF (ou CNPJ)\n✅ Conta de luz recente\n✅ Documento do imóvel\n✅ ART do projeto\n\nNós cuidamos de toda a burocracia com a concessionária!",
  },
  {
    keywords: ["monitoramento", "app", "aplicativo", "acompanhar", "controle"],
    response: "Sistema de Monitoramento! 📱\n\n✅ App mobile e web\n✅ Geração em tempo real\n✅ Histórico completo\n✅ Alertas de problemas\n✅ Economia acumulada\n✅ Previsão de geração\n\nAcompanhe sua produção 24/7!",
  },
  {
    keywords: ["obrigado", "obrigada", "valeu", "vlw", "thanks"],
    response: "Por nada! 😊 Fico feliz em ajudar! Se tiver mais dúvidas, estou aqui. Quer solicitar um orçamento gratuito?",
  },
  {
    keywords: ["tchau", "até logo", "ate logo", "adeus", "falou"],
    response: "Até logo! 👋 Foi um prazer ajudá-lo! Não esqueça de solicitar seu orçamento gratuito. Tenha um ótimo dia! ☀️",
  },
];

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Olá! 👋 Sou o assistente virtual da Solar Pulse. Como posso ajudá-lo com energia solar hoje?",
      sender: "bot",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase().trim();
    
    // Remove pontuação e caracteres especiais para melhor análise
    const cleanMessage = lowerMessage.replace(/[.,!?;]/g, ' ').trim();
    const words = cleanMessage.split(/\s+/);
    
    // Sistema de pontuação por relevância
    let bestMatch: { score: number; response: string } | null = null;
    
    for (const item of knowledgeBase) {
      let score = 0;
      
      // Verifica cada palavra-chave
      for (const keyword of item.keywords) {
        const cleanKeyword = keyword.toLowerCase().replace(/[.,!?;]/g, ' ').trim();
        
        // Match exato da frase completa (pontuação máxima)
        if (cleanMessage.includes(cleanKeyword)) {
          score += 10;
        }
        
        // Match de palavras individuais
        const keywordWords = cleanKeyword.split(/\s+/);
        for (const word of words) {
          if (keywordWords.includes(word) && word.length > 2) {
            score += 3;
          }
        }
        
        // Match parcial (substring)
        for (const word of words) {
          if (word.length > 3 && cleanKeyword.includes(word)) {
            score += 2;
          }
        }
      }
      
      // Atualiza melhor match se encontrou pontuação maior
      if (score > 0 && (!bestMatch || score > bestMatch.score)) {
        bestMatch = { score, response: item.response };
      }
    }
    
    // Se encontrou um match com pontuação razoável, retorna
    if (bestMatch && bestMatch.score >= 5) {
      return bestMatch.response;
    }
    
    // Resposta inteligente baseada em palavras-chave gerais não encontradas
    if (words.some(w => ['sim', 'ok', 'obrigado', 'obrigada', 'valeu', 'legal'].includes(w))) {
      return "De nada! 😊 Estou aqui para ajudar! Se tiver mais alguma dúvida sobre energia solar, é só perguntar!";
    }
    
    if (words.some(w => ['não', 'nao', 'negativo'].includes(w))) {
      return "Entendo! Se precisar de qualquer informação sobre energia solar, estou à disposição! 💡";
    }
    
    // Resposta padrão se não encontrar nada
    return "Desculpe, não entendi completamente sua pergunta. 🤔\n\nVocê pode perguntar sobre:\n• Preços e orçamentos\n• Instalação e prazos\n• Economia e payback\n• Garantias\n• Produtos (painéis, baterias)\n• Financiamento\n• Tipos de sistema (residencial, comercial, rural, industrial)\n• Como funciona\n• Contato\n\nOu clique nos botões abaixo para perguntas rápidas!";
  };

  const quickReplies = [
    { text: "💰 Preços", message: "Quanto custa um sistema solar?" },
    { text: "📋 Orçamento", message: "Quero solicitar um orçamento" },
    { text: "⚡ Economia", message: "Quanto vou economizar?" },
    { text: "🔧 Instalação", message: "Como funciona a instalação?" },
    { text: "⏱️ Prazos", message: "Qual o prazo de instalação?" },
    { text: "💳 Financiamento", message: "Vocês oferecem financiamento?" },
  ];

  const handleQuickReply = (message: string) => {
    // Simula o usuário enviando a mensagem
    const userMessage: Message = {
      id: Date.now().toString(),
      text: message,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simula delay de digitação do bot
    setTimeout(() => {
      const botResponse = getBotResponse(message);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    // Adiciona mensagem do usuário
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simula delay de digitação do bot
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Botão flutuante */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 bg-primary hover:bg-primary/90 text-white rounded-full p-4 shadow-lg transition-all hover:scale-110 animate-pulse"
          aria-label="Abrir chat"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Janela do chat */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 h-[600px] bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden border border-gray-200">
          {/* Header */}
          <div className="bg-primary text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 rounded-full p-2">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold">Solar Pulse</h3>
                <p className="text-xs opacity-90">Assistente Virtual</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-white/20 rounded-full p-1 transition-colors"
              aria-label="Fechar chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mensagens */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-2 ${
                  message.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.sender === "bot" && (
                  <div className="bg-primary text-white rounded-full p-2 h-8 w-8 flex items-center justify-center flex-shrink-0">
                    <Bot className="h-4 w-4" />
                  </div>
                )}
                <div
                  className={`max-w-[75%] rounded-lg p-3 ${
                    message.sender === "user"
                      ? "bg-primary text-white"
                      : "bg-white text-gray-800 shadow-sm"
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString("pt-BR", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                {message.sender === "user" && (
                  <div className="bg-gray-300 text-gray-700 rounded-full p-2 h-8 w-8 flex items-center justify-center flex-shrink-0">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Respostas Rápidas */}
          <div className="px-4 py-3 bg-white border-t border-gray-200">
            <p className="text-xs text-gray-600 mb-2 font-medium">⚡ Perguntas frequentes:</p>
            <div className="grid grid-cols-2 gap-2">
              {quickReplies.map((reply, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickReply(reply.message)}
                  className="text-xs bg-gradient-to-r from-blue-50 to-blue-100 hover:from-blue-100 hover:to-blue-200 text-gray-700 rounded-lg px-3 py-2.5 transition-all text-left font-medium shadow-sm hover:shadow"
                >
                  {reply.text}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua mensagem..."
                className="flex-1"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                size="icon"
                className="flex-shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Pergunte sobre preços, instalação, economia e mais!
            </p>
          </div>
        </div>
      )}
    </>
  );
}
