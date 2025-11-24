# Solar Pulse - Migração para Banco de Dados SQLite + Prisma

## ✅ O que foi implementado

### 1. **Banco de dados SQLite com Prisma ORM**
- ✅ Prisma instalado e configurado
- ✅ Schema completo com 7 modelos:
  - **User** - usuários e autenticação
  - **Client** - clientes
  - **Project** - projetos (relacionado com Client)
  - **Event** - eventos/agenda
  - **Page** - páginas estáticas
  - **Message** - mensagens de contato
  - **SiteConfig** - configurações e métricas do site

### 2. **APIs REST completas (CRUD)**
Todas as APIs foram criadas com endpoints GET, POST, PUT, DELETE:

- ✅ `/api/admin/pages` - Gerenciar páginas
- ✅ `/api/admin/clients` - Gerenciar clientes
- ✅ `/api/admin/projects` - Gerenciar projetos
- ✅ `/api/admin/events` - Gerenciar eventos
- ✅ `/api/admin/messages` - Gerenciar mensagens
- ✅ `/api/admin/metrics` - Métricas do dashboard (calculadas automaticamente)

### 3. **Autenticação migrada para banco**
- ✅ NextAuth configurado para usar User do Prisma
- ✅ Endpoint de reset de senha atualizado para usar banco
- ✅ Usuários de exemplo criados (admin, gerente)

### 4. **Dashboard dinâmico**
- ✅ Métricas calculadas automaticamente do banco
- ✅ Projetos recentes carregados do banco
- ✅ Eventos próximos carregados do banco

### 5. **Dados migrados**
- ✅ Script seed executado com sucesso
- ✅ Dados dos arquivos JSON importados para o banco
- ✅ Usuários criados com senha hasheada (bcrypt)

---

## 📁 Estrutura do banco

### Arquivo do banco
```
dev.db (SQLite) - na raiz do projeto
```

### Schema Prisma
```
prisma/schema.prisma
```

### Migrações
```
prisma/migrations/
  └─ 20251029100518_init/
```

---

## 🚀 Como usar

### Verificar o banco
```powershell
# Abrir o Prisma Studio para visualizar/editar dados
npx prisma studio
```

### Adicionar dados
```powershell
# Rodar o script de seed novamente
npx tsx prisma/seed.ts
```

### Criar nova migração (após alterar schema)
```powershell
npx prisma migrate dev --name nome_da_migracao
```

### Gerar Prisma Client (após pull ou mudanças)
```powershell
npx prisma generate
```

---

## 📡 Exemplos de uso das APIs

### 1. Listar todos os clientes
```typescript
GET /api/admin/clients
Resposta: { ok: true, data: [...] }
```

### 2. Criar novo cliente
```typescript
POST /api/admin/clients
Body: {
  name: "Empresa XYZ",
  email: "contato@xyz.com",
  phone: "(11) 98765-4321",
  cpfCnpj: "12.345.678/0001-90"
}
```

### 3. Atualizar cliente
```typescript
PUT /api/admin/clients
Body: {
  id: "cuid-do-cliente",
  name: "Empresa XYZ Ltda",
  ...
}
```

### 4. Excluir cliente
```typescript
DELETE /api/admin/clients?id=cuid-do-cliente
```

### 5. Buscar métricas do dashboard
```typescript
GET /api/admin/metrics
Resposta: {
  ok: true,
  data: {
    clients: 125,
    clientsChange: "+12%",
    projects: 85,
    ...
  }
}
```

### 6. Criar projeto (requer clientId)
```typescript
POST /api/admin/projects
Body: {
  clientId: "cuid-do-cliente",
  title: "Instalação Solar Comercial",
  type: "Comercial",
  status: "Em andamento",
  value: 150000,
  startDate: "2025-11-01"
}
```

---

## 🔐 Credenciais de login

Após o seed, você pode logar com:

**Admin:**
- Email: `admin@solarpulse.com.br`
- Senha: `admin123`

**Gerente:**
- Email: `gerente@solarpulse.com.br`
- Senha: `admin123`

---

## 🛠️ Próximos passos recomendados

### Pendente (opcionais):
1. **Atualizar páginas admin** para consumir as APIs:
   - [ ] `app/admin/clientes/page.tsx` - chamar `/api/admin/clients`
   - [ ] `app/admin/projetos/page.tsx` - chamar `/api/admin/projects`
   - [ ] `app/admin/mensagens/page.tsx` - chamar `/api/admin/messages`
   - [ ] `app/admin/agenda/page.tsx` - chamar `/api/admin/events`

2. **Adicionar validação e autenticação** nas APIs:
   - Verificar sessão NextAuth antes de permitir CRUD
   - Adicionar middleware de proteção

3. **Melhorias UX:**
   - Substituir `confirm()` por Dialogs
   - Adicionar toasts (sonner) para feedback
   - Implementar paginação nas listagens

4. **Backup e segurança:**
   - Script de backup do `dev.db`
   - Migrar para PostgreSQL em produção

---

## 📦 Arquivos importantes

### Criados/modificados:
- `prisma/schema.prisma` - definição do schema
- `prisma/seed.ts` - script para popular banco
- `lib/prisma.ts` - instância única do Prisma Client
- `.env` - variáveis de ambiente (DATABASE_URL)
- `dev.db` - banco SQLite
- `app/api/admin/*` - todas as APIs REST

### APIs migradas:
- `app/api/admin/pages/route.ts` - de JSON para Prisma ✅
- `app/api/dev/reset-password/route.ts` - de arquivo para Prisma ✅
- `lib/auth.ts` - de arquivo para Prisma ✅

---

## 🐛 Troubleshooting

### Erro: "Prisma Client not generated"
```powershell
npx prisma generate
```

### Erro: "Cannot find module @prisma/client"
```powershell
npm install @prisma/client --legacy-peer-deps
```

### Resetar banco (CUIDADO: apaga tudo)
```powershell
# Deletar banco
Remove-Item dev.db
# Recriar
npx prisma migrate dev --name init
npx tsx prisma/seed.ts
```

### Ver logs do Prisma
Já está habilitado em desenvolvimento. Veja o terminal do `npm run dev`.

---

## 📝 Notas técnicas

- **Banco:** SQLite (arquivo `dev.db`) - perfeito para desenvolvimento
- **ORM:** Prisma v6.18.0
- **IDs:** CUID (mais seguros que UUID v4)
- **Relacionamentos:** 
  - Client -> Project (One-to-Many, cascade delete)
- **Timestamps:** createdAt e updatedAt automáticos
- **Validação:** Básica no backend (campo required)
- **Segurança dev:** endpoint reset-password só funciona em NODE_ENV=development

---

## 🎉 Resumo

✅ Banco SQLite criado e populado  
✅ 7 modelos/tabelas implementados  
✅ 6 APIs REST completas com CRUD  
✅ Autenticação migrada para banco  
✅ Dashboard lendo dados do banco  
✅ Métricas calculadas dinamicamente  

**Próximo passo:** Atualizar as páginas admin client-side para consumir as novas APIs REST!
