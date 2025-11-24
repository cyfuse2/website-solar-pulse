"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Tabs, 
  TabsContent, 
  TabsList, 
  TabsTrigger 
} from "@/components/ui/tabs";
import { 
  Switch 
} from "@/components/ui/switch";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { 
  Save, 
  Globe, 
  Mail, 
  Shield, 
  Users, 
  Bell, 
  Palette,
  CheckCircle
} from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import PageHeader from "@/components/admin/page-header";

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState("geral");
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  // Estados para as diferentes configurações
  const [configGeral, setConfigGeral] = useState({
    nomeEmpresa: "Solar Pulse",
    telefone: "(11) 3456-7890",
    email: "contato@solarpulse.com.br",
    endereco: "Av. Paulista, 1000 - São Paulo, SP",
    horarioFuncionamento: "Segunda a Sexta, 8h às 18h"
  });
  
  const [configSite, setConfigSite] = useState({
    titulo: "Solar Pulse - Energia Solar para Todos",
    descricao: "Soluções em energia solar para residências, comércios e indústrias",
    palavrasChave: "energia solar, painéis solares, fotovoltaico, energia renovável",
    corPrimaria: "#0ea5e9",
    corSecundaria: "#0369a1",
    mostrarBlog: true,
    mostrarDepoimentos: true,
    mostrarParceiros: true
  });
  
  const [configEmail, setConfigEmail] = useState({
    servidorSMTP: "smtp.solarpulse.com.br",
    porta: "587",
    usuario: "notificacoes@solarpulse.com.br",
    senha: "••••••••••••",
    usarSSL: true,
    emailRemetente: "notificacoes@solarpulse.com.br",
    nomeRemetente: "Solar Pulse",
    emailRespostas: "contato@solarpulse.com.br"
  });
  
  const [configSeguranca, setConfigSeguranca] = useState({
    tempoSessao: "60",
    tentativasLogin: "5",
    bloqueioTempo: "15",
    forcaSenha: "alta",
    autenticacaoDoisFatores: false,
    logAcessos: true,
    logAlteracoes: true
  });
  
  const [configUsuarios, setConfigUsuarios] = useState({
    permitirCadastro: false,
    aprovarCadastros: true,
    nivelPadrao: "editor",
    permitirRecuperacao: true,
    tempoRecuperacao: "24"
  });
  
  const [configNotificacoes, setConfigNotificacoes] = useState({
    notificarNovosPedidos: true,
    notificarNovosMensagens: true,
    notificarAgendamentos: true,
    notificarCancelamentos: true,
    resumoDiario: true,
    resumoSemanal: true,
    horarioResumo: "18:00"
  });

  // Função para salvar as configurações
  const handleSave = () => {
    // Aqui seria implementada a lógica para salvar as configurações no backend
    console.log("Salvando configurações...");
    console.log("Tab ativa:", activeTab);
    
    // Simulação de salvamento bem-sucedido
    setSaveSuccess(true);
    
    // Exibir toast de sucesso
    toast({
      title: "Configurações salvas",
      description: "As alterações foram salvas com sucesso.",
      duration: 3000,
    });
    
    // Resetar o estado de sucesso após 3 segundos
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Configurações do Sistema"
        actions={(
          <Button 
            onClick={handleSave}
            className={saveSuccess ? "bg-green-600 hover:bg-green-700" : ""}
          >
            {saveSuccess ? (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                Salvo
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alterações
              </>
            )}
          </Button>
        )}
      />

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 md:grid-cols-6 w-full">
          <TabsTrigger value="geral">Geral</TabsTrigger>
          <TabsTrigger value="site">Site</TabsTrigger>
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="seguranca">Segurança</TabsTrigger>
          <TabsTrigger value="usuarios">Usuários</TabsTrigger>
          <TabsTrigger value="notificacoes">Notificações</TabsTrigger>
        </TabsList>
        
        {/* Configurações Gerais */}
        <TabsContent value="geral">
          <Card>
            <CardHeader>
              <CardTitle>Configurações Gerais</CardTitle>
              <CardDescription>
                Informações básicas da empresa exibidas no site e documentos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <FormLabel>Nome da Empresa</FormLabel>
                  <Input 
                    value={configGeral.nomeEmpresa} 
                    onChange={(e) => setConfigGeral({...configGeral, nomeEmpresa: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <FormLabel>Telefone</FormLabel>
                  <Input 
                    value={configGeral.telefone} 
                    onChange={(e) => setConfigGeral({...configGeral, telefone: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <FormLabel>Email</FormLabel>
                <Input 
                  value={configGeral.email} 
                  onChange={(e) => setConfigGeral({...configGeral, email: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <FormLabel>Endereço</FormLabel>
                <Input 
                  value={configGeral.endereco} 
                  onChange={(e) => setConfigGeral({...configGeral, endereco: e.target.value})}
                />
              </div>
              
              <div className="space-y-2">
                <FormLabel>Horário de Funcionamento</FormLabel>
                <Input 
                  value={configGeral.horarioFuncionamento} 
                  onChange={(e) => setConfigGeral({...configGeral, horarioFuncionamento: e.target.value})}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alterações
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Configurações do Site */}
        <TabsContent value="site">
          <Card>
            <CardHeader>
              <CardTitle>Configurações do Site</CardTitle>
              <CardDescription>
                Personalize a aparência e funcionalidades do site
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <FormLabel>Título do Site</FormLabel>
                <Input 
                  value={configSite.titulo} 
                  onChange={(e) => setConfigSite({...configSite, titulo: e.target.value})}
                />
                <FormDescription>
                  Exibido na aba do navegador e em resultados de busca
                </FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel>Descrição</FormLabel>
                <Textarea 
                  value={configSite.descricao} 
                  onChange={(e) => setConfigSite({...configSite, descricao: e.target.value})}
                />
                <FormDescription>
                  Breve descrição exibida em resultados de busca
                </FormDescription>
              </div>
              
              <div className="space-y-2">
                <FormLabel>Palavras-chave</FormLabel>
                <Input 
                  value={configSite.palavrasChave} 
                  onChange={(e) => setConfigSite({...configSite, palavrasChave: e.target.value})}
                />
                <FormDescription>
                  Separadas por vírgula
                </FormDescription>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <FormLabel>Cor Primária</FormLabel>
                  <div className="flex gap-2">
                    <Input 
                      type="color"
                      className="w-12 h-10 p-1"
                      value={configSite.corPrimaria} 
                      onChange={(e) => setConfigSite({...configSite, corPrimaria: e.target.value})}
                    />
                    <Input 
                      value={configSite.corPrimaria} 
                      onChange={(e) => setConfigSite({...configSite, corPrimaria: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <FormLabel>Cor Secundária</FormLabel>
                  <div className="flex gap-2">
                    <Input 
                      type="color"
                      className="w-12 h-10 p-1"
                      value={configSite.corSecundaria} 
                      onChange={(e) => setConfigSite({...configSite, corSecundaria: e.target.value})}
                    />
                    <Input 
                      value={configSite.corSecundaria} 
                      onChange={(e) => setConfigSite({...configSite, corSecundaria: e.target.value})}
                    />
                  </div>
                </div>
              </div>
              
              <div className="space-y-4 pt-4">
                <FormLabel>Seções Visíveis</FormLabel>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Blog</FormLabel>
                    <FormDescription>
                      Exibir seção de blog no site
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configSite.mostrarBlog}
                    onCheckedChange={(checked) => setConfigSite({...configSite, mostrarBlog: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Depoimentos</FormLabel>
                    <FormDescription>
                      Exibir seção de depoimentos de clientes
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configSite.mostrarDepoimentos}
                    onCheckedChange={(checked) => setConfigSite({...configSite, mostrarDepoimentos: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Parceiros</FormLabel>
                    <FormDescription>
                      Exibir seção de parceiros e fornecedores
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configSite.mostrarParceiros}
                    onCheckedChange={(checked) => setConfigSite({...configSite, mostrarParceiros: checked})}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alterações
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Configurações de Email */}
        <TabsContent value="email">
          <Card>
            <CardHeader>
              <CardTitle>Configurações de Email</CardTitle>
              <CardDescription>
                Configure o servidor de email para envio de notificações
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <FormLabel>Servidor SMTP</FormLabel>
                  <Input 
                    value={configEmail.servidorSMTP} 
                    onChange={(e) => setConfigEmail({...configEmail, servidorSMTP: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <FormLabel>Porta</FormLabel>
                  <Input 
                    value={configEmail.porta} 
                    onChange={(e) => setConfigEmail({...configEmail, porta: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <FormLabel>Usuário</FormLabel>
                  <Input 
                    value={configEmail.usuario} 
                    onChange={(e) => setConfigEmail({...configEmail, usuario: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <FormLabel>Senha</FormLabel>
                  <Input 
                    type="password"
                    value={configEmail.senha} 
                    onChange={(e) => setConfigEmail({...configEmail, senha: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch 
                  id="usar-ssl"
                  checked={configEmail.usarSSL}
                  onCheckedChange={(checked) => setConfigEmail({...configEmail, usarSSL: checked})}
                />
                <FormLabel htmlFor="usar-ssl">Usar SSL/TLS</FormLabel>
              </div>
              
              <div className="pt-4 border-t">
                <h3 className="text-lg font-medium mb-4">Configurações de Envio</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <FormLabel>Email do Remetente</FormLabel>
                    <Input 
                      value={configEmail.emailRemetente} 
                      onChange={(e) => setConfigEmail({...configEmail, emailRemetente: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <FormLabel>Nome do Remetente</FormLabel>
                    <Input 
                      value={configEmail.nomeRemetente} 
                      onChange={(e) => setConfigEmail({...configEmail, nomeRemetente: e.target.value})}
                    />
                  </div>
                </div>
                
                <div className="space-y-2 mt-4">
                  <FormLabel>Email para Respostas</FormLabel>
                  <Input 
                    value={configEmail.emailRespostas} 
                    onChange={(e) => setConfigEmail({...configEmail, emailRespostas: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="pt-4">
                <Button variant="outline">
                  Testar Conexão
                </Button>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alterações
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Configurações de Segurança */}
        <TabsContent value="seguranca">
          <Card>
            <CardHeader>
              <CardTitle>Configurações de Segurança</CardTitle>
              <CardDescription>
                Configure as políticas de segurança do sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <FormLabel>Tempo de Sessão (minutos)</FormLabel>
                  <Input 
                    type="number"
                    value={configSeguranca.tempoSessao} 
                    onChange={(e) => setConfigSeguranca({...configSeguranca, tempoSessao: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <FormLabel>Tentativas de Login</FormLabel>
                  <Input 
                    type="number"
                    value={configSeguranca.tentativasLogin} 
                    onChange={(e) => setConfigSeguranca({...configSeguranca, tentativasLogin: e.target.value})}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <FormLabel>Tempo de Bloqueio (minutos)</FormLabel>
                  <Input 
                    type="number"
                    value={configSeguranca.bloqueioTempo} 
                    onChange={(e) => setConfigSeguranca({...configSeguranca, bloqueioTempo: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <FormLabel>Força Mínima da Senha</FormLabel>
                  <Select 
                    value={configSeguranca.forcaSenha}
                    onValueChange={(value) => setConfigSeguranca({...configSeguranca, forcaSenha: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione a força mínima" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="baixa">Baixa</SelectItem>
                      <SelectItem value="media">Média</SelectItem>
                      <SelectItem value="alta">Alta</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Autenticação de Dois Fatores</FormLabel>
                    <FormDescription>
                      Exigir autenticação de dois fatores para todos os usuários
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configSeguranca.autenticacaoDoisFatores}
                    onCheckedChange={(checked) => setConfigSeguranca({...configSeguranca, autenticacaoDoisFatores: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Registrar Log de Acessos</FormLabel>
                    <FormDescription>
                      Manter registro de todos os acessos ao sistema
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configSeguranca.logAcessos}
                    onCheckedChange={(checked) => setConfigSeguranca({...configSeguranca, logAcessos: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Registrar Log de Alterações</FormLabel>
                    <FormDescription>
                      Manter registro de todas as alterações feitas no sistema
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configSeguranca.logAlteracoes}
                    onCheckedChange={(checked) => setConfigSeguranca({...configSeguranca, logAlteracoes: checked})}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alterações
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Configurações de Usuários */}
        <TabsContent value="usuarios">
          <Card>
            <CardHeader>
              <CardTitle>Configurações de Usuários</CardTitle>
              <CardDescription>
                Configure as políticas de usuários do sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Permitir Auto-cadastro</FormLabel>
                    <FormDescription>
                      Permitir que novos usuários se cadastrem no sistema
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configUsuarios.permitirCadastro}
                    onCheckedChange={(checked) => setConfigUsuarios({...configUsuarios, permitirCadastro: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Aprovar Novos Cadastros</FormLabel>
                    <FormDescription>
                      Novos cadastros precisam ser aprovados por um administrador
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configUsuarios.aprovarCadastros}
                    onCheckedChange={(checked) => setConfigUsuarios({...configUsuarios, aprovarCadastros: checked})}
                  />
                </div>
              </div>
              
              <div className="space-y-2 pt-4">
                <FormLabel>Nível de Acesso Padrão</FormLabel>
                <Select 
                  value={configUsuarios.nivelPadrao}
                  onValueChange={(value) => setConfigUsuarios({...configUsuarios, nivelPadrao: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o nível padrão" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="leitor">Leitor</SelectItem>
                    <SelectItem value="editor">Editor</SelectItem>
                    <SelectItem value="gerente">Gerente</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Permitir Recuperação de Senha</FormLabel>
                    <FormDescription>
                      Permitir que usuários recuperem suas senhas por email
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configUsuarios.permitirRecuperacao}
                    onCheckedChange={(checked) => setConfigUsuarios({...configUsuarios, permitirRecuperacao: checked})}
                  />
                </div>
                
                <div className="space-y-2">
                  <FormLabel>Tempo de Expiração do Link (horas)</FormLabel>
                  <Input 
                    type="number"
                    value={configUsuarios.tempoRecuperacao} 
                    onChange={(e) => setConfigUsuarios({...configUsuarios, tempoRecuperacao: e.target.value})}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alterações
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        {/* Configurações de Notificações */}
        <TabsContent value="notificacoes">
          <Card>
            <CardHeader>
              <CardTitle>Configurações de Notificações</CardTitle>
              <CardDescription>
                Configure as notificações do sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <FormLabel className="text-lg">Notificações em Tempo Real</FormLabel>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Novos Pedidos</FormLabel>
                    <FormDescription>
                      Notificar quando novos pedidos forem recebidos
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configNotificacoes.notificarNovosPedidos}
                    onCheckedChange={(checked) => setConfigNotificacoes({...configNotificacoes, notificarNovosPedidos: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Novas Mensagens</FormLabel>
                    <FormDescription>
                      Notificar quando novas mensagens forem recebidas
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configNotificacoes.notificarNovosMensagens}
                    onCheckedChange={(checked) => setConfigNotificacoes({...configNotificacoes, notificarNovosMensagens: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Novos Agendamentos</FormLabel>
                    <FormDescription>
                      Notificar quando novos agendamentos forem criados
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configNotificacoes.notificarAgendamentos}
                    onCheckedChange={(checked) => setConfigNotificacoes({...configNotificacoes, notificarAgendamentos: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Cancelamentos</FormLabel>
                    <FormDescription>
                      Notificar quando agendamentos forem cancelados
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configNotificacoes.notificarCancelamentos}
                    onCheckedChange={(checked) => setConfigNotificacoes({...configNotificacoes, notificarCancelamentos: checked})}
                  />
                </div>
              </div>
              
              <div className="space-y-4 pt-6 border-t">
                <FormLabel className="text-lg">Resumos Periódicos</FormLabel>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Resumo Diário</FormLabel>
                    <FormDescription>
                      Enviar resumo diário das atividades
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configNotificacoes.resumoDiario}
                    onCheckedChange={(checked) => setConfigNotificacoes({...configNotificacoes, resumoDiario: checked})}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Resumo Semanal</FormLabel>
                    <FormDescription>
                      Enviar resumo semanal das atividades
                    </FormDescription>
                  </div>
                  <Switch 
                    checked={configNotificacoes.resumoSemanal}
                    onCheckedChange={(checked) => setConfigNotificacoes({...configNotificacoes, resumoSemanal: checked})}
                  />
                </div>
                
                <div className="space-y-2 pt-2">
                  <FormLabel>Horário de Envio</FormLabel>
                  <Input 
                    type="time"
                    value={configNotificacoes.horarioResumo} 
                    onChange={(e) => setConfigNotificacoes({...configNotificacoes, horarioResumo: e.target.value})}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSave}>
                <Save className="mr-2 h-4 w-4" />
                Salvar Alterações
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}