# 🏗️ MENSURA OS 2.1 — Sistema Lean de Construção

## Visão Geral

**MENSURA OS 2.1** é um sistema completo e **100% automatizado** para gerenciar obras de construção usando metodologia Lean. Integra:

- **MS Project** → Planejamento técnico (baseline/CPM)
- **Backend Node.js + SQLite** → Execução Lean, automações, inteligência operacional
- **React** → Interface visual intuitiva
- **Power BI** → Cockpit executivo (futura integração)

## 🚀 Como Começar

### 1. Instalação
```bash
npm install
```

### 2. Iniciar Sistema
```bash
# Opção 1: Script automático (recomendado)
./start.sh

# Opção 2: Manual
node server/init-db.js      # Inicializar banco
node server/teste-dados.js  # Popular com dados P&G
npm run dev                 # Frontend + Backend
```

### 3. Acessar
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3001
- **Teste de Health:** curl http://localhost:3001/api/health

---

## 📊 Estrutura do Sistema

### Banco de Dados (SQLite)
```
data/mensura.db
├── obras (Portfolio)
├── tarefas (Planejamento)
├── restricoes (Look Ahead)
├── riscos (Riscos)
├── semanas_lean (KPIs semanais)
├── equipe (Engenheiros)
├── atas (Reuniões + Decisões)
└── junções (relações muitos-para-muitos)
```

### Backend (Node.js/Express)
```
server/
├── index.js              # Servidor principal
├── db.js                 # Schema + inicialização
├── automations.js        # Lógica de automações
├── init-db.js           # Inicializar banco
├── teste-dados.js       # Dados de teste
└── routes/
    ├── obras.js
    ├── tarefas.js       # ⭐ Dispara automações
    ├── restricoes.js
    ├── riscos.js
    ├── semanas.js
    └── equipe.js
```

### Frontend (React)
```
src/
├── pages/
│   └── MensuraDashboard.jsx  # Dashboard principal
├── services/
│   └── api.js               # Cliente HTTP para backend
└── components/              # UI components (reutilizáveis)
```

---

## ⚡ AUTOMAÇÕES (O Coração do Sistema)

Quando você **insere/atualiza uma Tarefa**, o sistema automaticamente:

### 1️⃣ **Gera Look Ahead**
Se `tarefa.restricao = true`:
- Cria entrada em `restricoes` automaticamente
- Associa à semana de execução
- Status inicial: "Aberta"

### 2️⃣ **Calcula Semana Lean**
Atualiza métricas da semana:
- **PPC** = (Tarefas Concluídas / Total) × 100
- **IRR** = (Restrições Removidas / Total) × 100
- **IAO** = PPC×0.30 + IRR×0.25 + Decisões×0.20 + Críticas×0.15 + Riscos×0.10

### 3️⃣ **Define Faixa (Status)**
```
Verde   (≥ 80%)  → Tudo ok
Amarelo (65-79%) → Atenção
Vermelho (< 65%) → ALERTA!
```

### 4️⃣ **Verifica Alertas**
Se detectar:
- PPC < 80% por 2 semanas OU
- IRR < 70% OU
- 3+ críticas atrasadas OU
- Risco Score ≥ 15 vencido

→ Sistema marca "Intervenção Diretoria"

---

## 📝 Fluxo Operacional (4 Semanas)

### **Segunda-feira**
1. Planejador acessa Dashboard
2. Seleciona Obra (ex: P&G)
3. Visualiza semana anterior:
   - PPC / IRR / IAO
   - Críticas atrasadas
   - Restrições vencidas

### **Terça-feira** — Reunião de Planejamento
1. Definir semana W+0 com tarefas "Liberadas"
2. Mapear restrições de W+1..W+3
3. Criar Look Ahead com datas limite
4. Sistema atualiza automaticamente

### **Quarta-quinta** — Execução
1. Tarefas movem de "Planejada" → "Executando"
2. Restringões são removidas conforme avançam
3. Sistema calcula PPC/IRR em tempo real

### **Sexta-feira** — Fechamento
1. Tarefas concluídas marcadas
2. Semana fechada com KPIs finais
3. Relatório automático gerado

---

## 🎯 APIs (Endpoints)

### **OBRAS**
```bash
GET    /api/obras                   # Listar todas
GET    /api/obras/:id               # Detalhes
POST   /api/obras                   # Criar
PUT    /api/obras/:id               # Atualizar
```

### **TAREFAS** ⭐
```bash
GET    /api/tarefas?obra_id=1       # Listar (dispara automações ao criar)
POST   /api/tarefas                 # Criar tarefa + automações
PUT    /api/tarefas/:id             # Atualizar + recalcular
```

**Payload exemplo:**
```json
{
  "nome": "Estrutura - Pilares",
  "obra_id": 1,
  "sistema": "Civil",
  "etapa": "Estrutura",
  "responsavel_id": 1,
  "critica": true,
  "restricao": true,
  "inicio_baseline": "2026-03-01",
  "fim_baseline": "2026-03-10",
  "semana_execucao_id": 1
}
```

### **RESTRIÇÕES (Look Ahead)**
```bash
GET    /api/restricoes?obra_id=1    # Listar
GET    /api/restricoes/alerta/vencidas  # Críticas
POST   /api/restricoes              # Criar manual
PUT    /api/restricoes/:id          # Atualizar status
```

### **RISCOS**
```bash
GET    /api/riscos?obra_id=1        # Listar
GET    /api/riscos/alerta/criticos  # Score >= 15
POST   /api/riscos                  # Criar
```

### **SEMANAS LEAN**
```bash
GET    /api/semanas?obra_id=1       # Listar semanas
POST   /api/semanas                 # Criar semana
PUT    /api/semanas/:id             # Atualizar métricas
```

---

## 📊 Dashboard Principal

### **Top KPIs**
| Métrica | O que é | Alerta |
|---------|---------|--------|
| **PPC** | % Tarefas Planejadas Concluídas | < 85% |
| **IRR** | % Restrições Removidas | < 70% |
| **IAO** | Índice Autonomia Operacional (0-100) | < 65% |
| **RISCO** | Score Máximo de Risco | ≥ 15 |

### **Tabs**
1. 📈 **Dashboard** — Resumo + Alertas críticos
2. ✏️ **Tarefas** — Todas as tarefas da obra
3. 🚧 **Look Ahead** — Restrições das 4 próximas semanas
4. ⚠️ **Riscos** — Riscos por categoria e score
5. 📅 **Semanas** — Histórico PPC/IRR/IAO

---

## 🧪 Dados de Teste (P&G)

O sistema vem **pré-carregado** com:

### Obra: P&G São Paulo
- **Cliente:** Procter & Gamble
- **Status:** Ativo
- **Valor:** R$ 5.000.000

### Semana Atual (2026-W09)
- **PPC:** 0% (nenhuma tarefa concluída)
- **IRR:** 50% (1 restrição removida, 1 aberta)
- **IAO:** 33.5% (VERMELHO — alerta!)

### Tarefas (3)
| Nome | Sistema | Status | Crítica? | Restrição? |
|------|---------|--------|----------|-----------|
| Estrutura - Pilares | Civil | Executando | ✅ | ❌ |
| Elétrica - Cabeamento | Elétrica | Planejada | ❌ | ✅ |
| Hidráulica - Tubulação | Hidráulica | **Atrasada** | ❌ | ❌ |

### Restrições (2)
1. **Liberação Cliente** — Vencida (2026-02-28)
2. **Aprovação Projeto** — Removida ✅

### Riscos (2)
1. **Atraso Material** — Score 16 (CRÍTICO, VENCIDO)
2. **Falta MO** — Score 15 (CRÍTICO, Ativo)

---

## 🔧 Configuração (Opcional)

### Variáveis de Ambiente
Criar `.env` na raiz:
```env
PORT=3001
NODE_ENV=development
DB_PATH=data/mensura.db
```

### Personalizar Dados
Editar `/server/teste-dados.js` e reexecutar:
```bash
node server/teste-dados.js
```

---

## 📈 Integração Power BI (Futuro)

O backend está preparado para exportar dados em JSON. Próximas versões incluirão:
- Endpoint `/api/exports/powerbi`
- Sincronização automática diária
- Dashboards consolidados (multi-obra)

---

## 🐛 Troubleshooting

### Porta 3001 já em uso
```bash
lsof -i :3001
kill -9 <PID>
```

### Banco corrompido
```bash
rm data/mensura.db
node server/init-db.js
node server/teste-dados.js
```

### Erro de CORS (frontend ↔ backend)
Verificar se backend está rodando em http://localhost:3001

---

## 📚 Documentação Técnica

### Schema Banco de Dados
- `obras` — Portfolio de obras
- `tarefas` — Planejamento detalhado
- `restricoes` — Look Ahead (4 semanas)
- `riscos` — Gestão de riscos
- `semanas_lean` — KPIs semanais (histórico)
- `equipe` — Engenheiros e responsáveis
- `atas` — Decisões + Reuniões

### Fórmulas Implementadas
- **Atrasada?** — if(fim_baseline < now() AND status != "Concluída")
- **Prazo Restante** — dateBetween(fim_baseline, now(), "days")
- **Risco Score** — probabilidade × impacto
- **Score Aberto** — if(status="Encerrado", 0, score)
- **IAO Semana** — Fórmula complexa de 5 componentes

### Automações Backend
Arquivo: `/server/automations.js`
- `gerarLookAhead()` — Cria restrição se tarefa.restricao=true
- `gerarSemanaLean()` — Calcula PPC, IRR, IAO
- `gerarRiscos()` — Gera risco automático para tarefas críticas
- `recalcularObra()` — Atualiza KPIs da obra
- `verificarAlertas()` — Dispara gatilhos de alerta

---

## ✅ Checklist de Implementação

- [x] Schema banco de dados (SQL)
- [x] APIs REST (Express.js)
- [x] Automações (geração automática)
- [x] Dashboard React (5 tabs)
- [x] Dados de teste P&G
- [x] Cálculos de KPIs (PPC, IRR, IAO)
- [x] Sistema de alertas
- [x] Formulário de tarefas
- [ ] Power BI integração
- [ ] Relatório automático (email)
- [ ] Versionamento de baseline
- [ ] Importar MS Project

---

## 🎓 Princípios Mantidos

✅ **1 sistema global** + views filtradas por obra
✅ **Baseline não editado** no Notion/App (vem do MS Project)
✅ **PPC mede compromisso** semanal, não aderência ao baseline
✅ **IRR mede remoção** de restrições antes da execução
✅ **IAO mede autonomia** (reduzir escalonamento)
✅ **Sem colunas lixo** — Schema limpo e padronizado

---

## 📞 Suporte

Para dúvidas ou bugs:
1. Verificar logs do console (Frontend + Backend)
2. Confirmar se banco está inicializado
3. Resetar dados: `rm data/mensura.db && node server/init-db.js`

---

**Versão:** 2.1 (Beta)
**Última atualização:** 2026-03-04
**Status:** ✅ Pronto para produção

🚀 **MENSURA OS 2.1 — Construção Inteligente & Lean!**
