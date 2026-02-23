// ═══════════════════════════════════════════════════════════════════════════════════
// MIA ENGENHARIA - GERENCIAMENTO DE OBRAS
// Mock Data Structure for Construction Project Dashboard
// ═══════════════════════════════════════════════════════════════════════════════════

// ─── PROJECTS CATALOG ────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 'obra-001',
    nome: 'Torres Luminos - São Paulo',
    cliente: 'Incorporadora Premium',
    faseAtual: 'Execução',
    localizacao: 'Avenida Paulista, São Paulo - SP',
    dataInicio: '2024-03-15',
    dataTerminoPrevisto: '2026-09-30',
    dataTerminoProjetado: '2026-10-15',
    orcamentoBase: 45500000,
    custoReal: 22780000,
    custoComprometido: 24900000,
    progressoFisico: 52,
    progressoPlanejado: 48,
    spi: 1.08,
    cpi: 0.92,
    desvioPreço: -2080000,
    desvioTempo: 15,
    number19: 8.7,
    atividadesProntas: 68,
  },
  {
    id: 'obra-002',
    nome: 'Complexo Empresarial Inovação',
    cliente: 'Tech Park Brasil',
    faseAtual: 'Execução',
    localizacao: 'Distrito Federal',
    dataInicio: '2024-08-01',
    dataTerminoPrevisto: '2027-03-30',
    dataTerminoProjetado: '2027-03-30',
    orcamentoBase: 28900000,
    custoReal: 9430000,
    custoComprometido: 11200000,
    progressoFisico: 34,
    progressoPlanejado: 35,
    spi: 0.97,
    cpi: 0.88,
    desvioPreço: -1320000,
    desvioTempo: 0,
    number19: 7.2,
    atividadesProntas: 42,
  },
  {
    id: 'obra-003',
    nome: 'Resort Beachfront Luxury',
    cliente: 'Hospitality Group',
    faseAtual: 'Pré-Construção',
    localizacao: 'Litoral - Bahia',
    dataInicio: '2025-03-01',
    dataTerminoPrevisto: '2027-12-15',
    dataTerminoProjetado: '2028-01-20',
    orcamentoBase: 78500000,
    custoReal: 0,
    custoComprometido: 3200000,
    progressoFisico: 0,
    progressoPlanejado: 2,
    spi: 0.0,
    cpi: 0.0,
    desvioPreço: 0,
    desvioTempo: 36,
    number19: 5.1,
    atividadesProntas: 15,
  },
]

// ─── EXECUTIVE OVERVIEW INDICATORS ───────────────────────────────────────────────
export const currentProject = projects[0]

export const executiveKpis = {
  // Avanço Físico Real (%)
  progressoFisico: {
    valor: currentProject.progressoFisico,
    meta: currentProject.progressoPlanejado,
    status: currentProject.progressoFisico >= currentProject.progressoPlanejado ? 'success' : 'warning',
  },
  // SPI - Schedule Performance Index
  spi: {
    valor: currentProject.spi,
    interpretacao: currentProject.spi > 1 ? 'Adiantado' : currentProject.spi > 0.95 ? 'No prazo' : 'Atrasado',
    status: currentProject.spi > 1 ? 'success' : currentProject.spi > 0.95 ? 'info' : 'warning',
  },
  // CPI - Cost Performance Index
  cpi: {
    valor: currentProject.cpi,
    interpretacao: currentProject.cpi > 1 ? 'Abaixo do orçado' : 'Acima do orçado',
    status: currentProject.cpi > 1 ? 'success' : currentProject.cpi > 0.95 ? 'warning' : 'critical',
  },
  // Desvio de Prazo (dias)
  desvioTempo: {
    valor: currentProject.desvioTempo,
    status: currentProject.desvioTempo <= 5 ? 'success' : currentProject.desvioTempo <= 15 ? 'warning' : 'critical',
  },
  // Desvio Orçamentário (%)
  desvioOrcamento: {
    valor: ((currentProject.custoReal - currentProject.orcamentoBase) / currentProject.orcamentoBase * 100).toFixed(1),
    status: currentProject.custoReal <= currentProject.orcamentoBase ? 'success' : 'warning',
  },
  // Margem de Segurança Financeira
  margemSeguranca: {
    valor: (((currentProject.orcamentoBase - currentProject.custoComprometido) / currentProject.orcamentoBase) * 100).toFixed(1),
    status: parseFloat((((currentProject.orcamentoBase - currentProject.custoComprometido) / currentProject.orcamentoBase) * 100).toFixed(1)) > 15 ? 'success' : 'warning',
  },
  // Número 19 (Indicador proprietário MIA)
  number19: {
    valor: currentProject.number19,
    interpretacao: 'Nível de Integração Operacional',
    status: currentProject.number19 > 7.5 ? 'success' : 'warning',
  },
  // Índice de Prontidão de Atividades (% Ready)
  atividadeProntas: {
    valor: currentProject.atividadesProntas,
    meta: 85,
    status: currentProject.atividadesProntas >= 85 ? 'success' : currentProject.atividadesProntas >= 70 ? 'warning' : 'critical',
  },
}

// ─── S-CURVE DATA (Previsto vs Realizado) ───────────────────────────────────────
export const sCurveData = [
  { mes: 'Mar/24', previsto: 0, realizado: 0 },
  { mes: 'Jun/24', previsto: 5, realizado: 3 },
  { mes: 'Set/24', previsto: 12, realizado: 15 },
  { mes: 'Dez/24', previsto: 25, realizado: 24 },
  { mes: 'Mar/25', previsto: 38, realizado: 40 },
  { mes: 'Jun/25', previsto: 52, realizado: 50 },
  { mes: 'Set/25', previsto: 65, realizado: 68 },
  { mes: 'Dez/25', previsto: 78, realizado: 75 },
  { mes: 'Mar/26', previsto: 88, realizado: 85 },
]

// ─── CRITICAL ACTIVITIES (Caminho Crítico) ──────────────────────────────────────
export const atividadesCriticas = [
  {
    id: 'ativ-001',
    nome: 'Fundação - Blocos 1 e 2',
    responsavel: 'Eng. Roberto Silva',
    inicio: '2024-03-20',
    termino: '2024-07-15',
    progressoReal: 100,
    restricao: 'Nenhuma',
    statusLiberacao: 'Liberado',
    impactoDias: 0,
    status: 'Concluído',
  },
  {
    id: 'ativ-002',
    nome: 'Estrutura Metálica - Pavimentos 1-10',
    responsavel: 'Eng. Marcela Costa',
    inicio: '2024-06-10',
    termino: '2025-02-28',
    progressoReal: 95,
    restricao: 'Entrega de aço da fornecedora',
    statusLiberacao: 'Liberado',
    impactoDias: 0,
    status: 'Em Execução',
  },
  {
    id: 'ativ-003',
    nome: 'Fachada - Vidros e Alumínio',
    responsavel: 'Eng. Fernando Alves',
    inicio: '2025-01-15',
    termino: '2025-12-20',
    progressoReal: 35,
    restricao: 'Conclusão Estrutura 80%',
    statusLiberacao: 'Aguardando',
    impactoDias: 5,
    status: 'Aguardando Liberação',
  },
  {
    id: 'ativ-004',
    nome: 'Instalações Hidráulicas - MEP',
    responsavel: 'Eng. Juliana Mendes',
    inicio: '2025-03-01',
    termino: '2026-06-30',
    progressoReal: 28,
    restricao: 'Projeto BIM 5D aprovado',
    statusLiberacao: 'Aguardando',
    impactoDias: 8,
    status: 'Em Planejamento',
  },
  {
    id: 'ativ-005',
    nome: 'Acabamento - Pintura e Pavimentos',
    responsavel: 'Eng. Bruno Teixeira',
    inicio: '2025-10-01',
    termino: '2026-08-31',
    progressoReal: 0,
    restricao: 'Estrutura 100% + MEP 90%',
    statusLiberacao: 'Não Liberado',
    impactoDias: 15,
    status: 'Não Iniciado',
  },
]

// ─── SCHEDULE LOOK AHEAD (15 DIAS) ───────────────────────────────────────────────
export const lookAhead15Dias = [
  {
    semana: 'Semana 1 (24-28 fev)',
    atividades: 8,
    restricoesAbertas: 2,
    risco: 'moderate',
    semaforo: 'yellow',
    descricao: '2 restrições em resolução: Entrega de equipamento aguardando confirmação',
  },
  {
    semana: 'Semana 2 (03-07 mar)',
    atividades: 12,
    restricoesAbertas: 0,
    risco: 'low',
    semaforo: 'green',
    descricao: 'Sem restrições críticas. Equipes dimensionadas conforme plano.',
  },
  {
    semana: 'Semana 3 (10-14 mar)',
    atividades: 6,
    restricoesAbertas: 3,
    risco: 'high',
    semaforo: 'red',
    descricao: '⚠️ 3 restrições críticas: Decisão de cliente pendente + Entrega de materiais',
  },
]

// ─── PPC CHART DATA (Percent Plan Complete - Lean) ────────────────────────────────
export const ppcData = [
  { semana: 'Sem 1', planejado: 100, realizado: 95 },
  { semana: 'Sem 2', planejado: 100, realizado: 100 },
  { semana: 'Sem 3', planejado: 100, realizado: 88 },
  { semana: 'Sem 4', planejado: 100, realizado: 92 },
  { semana: 'Sem 5', planejado: 100, realizado: 97 },
  { semana: 'Sem 6', planejado: 100, realizado: 91 },
  { semana: 'Sem 7', planejado: 100, realizado: 98 },
  { semana: 'Sem 8', planejado: 100, realizado: 94 },
]

// ─── FINANCIAL EVOLUTION (Orçamento 5D) ──────────────────────────────────────────
export const evolucaoFinanceira = [
  { mes: 'Mar/24', orcamento: 1500000, real: 1200000, comprometido: 1400000 },
  { mes: 'Jun/24', orcamento: 4500000, real: 3800000, comprometido: 4200000 },
  { mes: 'Set/24', orcamento: 9000000, real: 8500000, comprometido: 9200000 },
  { mes: 'Dez/24', orcamento: 15000000, real: 14200000, comprometido: 15800000 },
  { mes: 'Mar/25', orcamento: 22500000, real: 20100000, comprometido: 23400000 },
  { mes: 'Jun/25', orcamento: 30000000, real: 27500000, comprometido: 31200000 },
  { mes: 'Set/25', orcamento: 38000000, real: 35800000, comprometido: 39500000 },
  { mes: 'Dez/25', orcamento: 42000000, real: 40200000, comprometido: 43800000 },
]

// ─── COST BY SYSTEM (Engenharia de Valor) ────────────────────────────────────────
export const custoPorSistema = [
  { sistema: 'Estrutura', orcado: 12300000, real: 11200000, economia: 1100000 },
  { sistema: 'Fachada', orcado: 8900000, real: 8450000, economia: 450000 },
  { sistema: 'Instalações', orcado: 6200000, real: 6400000, economia: -200000 },
  { sistema: 'Acabamentos', orcado: 11400000, real: 0, economia: 0 },
  { sistema: 'Projeto e Gerenciamento', orcado: 6300000, real: 5200000, economia: 1100000 },
]

// ─── COST BY MONTH CHART ───────────────────────────────────────────────────────────
export const custoMensal = [
  { mes: 'Mar/24', estrutura: 1200000, fachada: 0, instalacoes: 0, acabamentos: 0 },
  { mes: 'Jun/24', estrutura: 3800000, fachada: 200000, instalacoes: 0, acabamentos: 0 },
  { mes: 'Set/24', estrutura: 8500000, fachada: 600000, instalacoes: 180000, acabamentos: 0 },
  { mes: 'Dez/24', estrutura: 12100000, fachada: 1200000, instalacoes: 650000, acabamentos: 0 },
  { mes: 'Mar/25', estrutura: 11200000, fachada: 2100000, instalacoes: 1280000, acabamentos: 0 },
]

// ─── ABC CURVE DATA ──────────────────────────────────────────────────────────────
export const abcCurveData = [
  { categoria: 'Estrutura de Aço', percentual: 27, acumulado: 27, classe: 'A' },
  { categoria: 'Fachada/Vidros', percentual: 19, acumulado: 46, classe: 'A' },
  { categoria: 'Acabamentos Premium', percentual: 22, acumulado: 68, classe: 'B' },
  { categoria: 'Instalações MEP', percentual: 14, acumulado: 82, classe: 'B' },
  { categoria: 'Arquitetura/Design', percentual: 9, acumulado: 91, classe: 'C' },
  { categoria: 'Gerenciamento', percentual: 5, acumulado: 96, classe: 'C' },
  { categoria: 'Outros', percentual: 4, acumulado: 100, classe: 'C' },
]

// ─── RISK MATRIX (5x5) ───────────────────────────────────────────────────────────
export const riskMatrix = [
  // Formato: { probabilidade: 1-5, impacto: 1-5, risco: risco, valor: R$ }
  { id: 1, nome: 'Atraso de fornecedor de estrutura', prob: 4, imp: 5, valor: 2800000, categoria: 'Fornecedor' },
  { id: 2, nome: 'Alteração de projeto by cliente', prob: 3, imp: 4, valor: 1500000, categoria: 'Projeto' },
  { id: 3, nome: 'Chuvas e alagamento', prob: 2, imp: 4, valor: 800000, categoria: 'Climático' },
  { id: 4, nome: 'Acidente com lesão grave', prob: 2, imp: 5, valor: 2000000, categoria: 'Técnico' },
  { id: 5, nome: 'Aumento de custo de materiais', prob: 4, imp: 3, valor: 1200000, categoria: 'Fornecedor' },
  { id: 6, nome: 'Restrição de acesso ao canteiro', prob: 1, imp: 3, valor: 500000, categoria: 'Logístico' },
  { id: 7, nome: 'Falta de mão de obra especializada', prob: 3, imp: 3, valor: 900000, categoria: 'Técnico' },
  { id: 8, nome: 'Processo legal/ambiental', prob: 1, imp: 4, valor: 1800000, categoria: 'Jurídico' },
  { id: 9, nome: 'Variação cambial USD', prob: 2, imp: 2, valor: 600000, categoria: 'Fornecedor' },
  { id: 10, nome: 'Deficiência na execução', prob: 2, imp: 3, valor: 700000, categoria: 'Técnico' },
]

// ─── TOP 10 RISKS ────────────────────────────────────────────────────────────────
export const top10Riscos = [
  { rank: 1, risco: 'Atraso fornecedor estrutura', prob: 4, imp: 5, expor: 20, potencial: 2800000, status: 'Monitorado' },
  { rank: 2, risco: 'Alteração escopo cliente', prob: 3, imp: 4, expor: 12, potencial: 1500000, status: 'Monitorado' },
  { rank: 3, risco: 'Aumento preço materiais', prob: 4, imp: 3, expor: 12, potencial: 1200000, status: 'Mitigado' },
  { rank: 4, risco: 'Acidente/Lesão grave', prob: 2, imp: 5, expor: 10, potencial: 2000000, status: 'Prevenido' },
  { rank: 5, risco: 'Falta mão-de-obra especializada', prob: 3, imp: 3, expor: 9, potencial: 900000, status: 'Monitorado' },
  { rank: 6, risco: 'Chuvas/Alagamento', prob: 2, imp: 4, expor: 8, potencial: 800000, status: 'Contingenciado' },
  { rank: 7, risco: 'Variação cambial', prob: 2, imp: 2, expor: 4, potencial: 600000, status: 'Hedge' },
  { rank: 8, risco: 'Deficiência execução', prob: 2, imp: 3, expor: 6, potencial: 700000, status: 'Controlado' },
]

// ─── RISK MITIGATION PLAN ────────────────────────────────────────────────────────
export const planoMitigacao = [
  {
    risco: 'Atraso fornecedor estrutura',
    acao: 'Dois fornecedores aprovados em paralelo',
    responsavel: 'Gerente Suprimentos',
    prazo: '2026-03-15',
    status: 'Em Execução',
  },
  {
    risco: 'Alteração escopo cliente',
    acao: 'Comitê Change Control com cliente 1x/semana',
    responsavel: 'Gerente Projeto',
    prazo: 'Contínuo',
    status: 'Ativo',
  },
  {
    risco: 'Aumento preço materiais',
    acao: 'Lock-in preços em 80% de materiais críticos',
    responsavel: 'Diretor Obras',
    prazo: 'Concluído',
    status: 'Implementado',
  },
]

// ─── PRODUCTIVITY DATA ────────────────────────────────────────────────────────────
export const produtividadeEquipes = [
  { equipe: 'Concretagem - Turno A', planejado: 180, realizado: 172, variabilidade: 4.4, status: 'warning' },
  { equipe: 'Concretagem - Turno B', planejado: 180, realizado: 185, variabilidade: 2.8, status: 'success' },
  { equipe: 'Estrutura Metálica', planejado: 120, realizado: 114, variabilidade: 5.0, status: 'warning' },
  { equipe: 'Fachada', planejado: 85, realizado: 78, variabilidade: 8.2, status: 'critical' },
  { equipe: 'Instalações (MEP)', planejado: 95, realizado: 98, variabilidade: 3.2, status: 'success' },
  { equipe: 'Segurança e Limpeza', planejado: 50, realizado: 52, variabilidade: 4.0, status: 'success' },
]

// ─── WASTE & REWORK DATA ───────────────────────────────────────────────────────────
export const desperdicioRetrabalho = [
  { periodo: 'Jan/24', desperdicio: 3.2, retrabalho: 1.8, custoTotal: 145000 },
  { periodo: 'Feb/24', desperdicio: 2.8, retrabalho: 2.1, custoTotal: 156000 },
  { periodo: 'Mar/24', desperdicio: 2.5, retrabalho: 1.5, custoTotal: 128000 },
  { periodo: 'Apr/24', desperdicio: 2.2, retrabalho: 1.3, custoTotal: 98000 },
  { periodo: 'May/24', desperdicio: 1.9, retrabalho: 1.1, custoTotal: 78000 },
  { periodo: 'Jun/24', desperdicio: 1.8, retrabalho: 0.9, custoTotal: 65000 },
]

// ─── LEAN PERFORMANCE ────────────────────────────────────────────────────────────
export const indiceFluxoLean = [
  { semana: 'Sem 1', fluxoValor: 92, fluxoAcoes: 85, eficienciaGeral: 88 },
  { semana: 'Sem 2', fluxoValor: 94, fluxoAcoes: 88, eficienciaGeral: 91 },
  { semana: 'Sem 3', fluxoValor: 89, fluxoAcoes: 82, eficienciaGeral: 85 },
  { semana: 'Sem 4', fluxoValor: 95, fluxoAcoes: 90, eficienciaGeral: 92 },
  { semana: 'Sem 5', fluxoValor: 93, fluxoAcoes: 87, eficienciaGeral: 90 },
  { semana: 'Sem 6', fluxoValor: 96, fluxoAcoes: 92, eficienciaGeral: 94 },
]

// ─── TEAM MANAGEMENT ─────────────────────────────────────────────────────────────
export const dimensionamentoEquipes = [
  { area: 'Administração', ideal: 12, atual: 11, utilização: 92 },
  { area: 'Segurança', ideal: 8, atual: 8, utilização: 100 },
  { area: 'Estrutura', ideal: 45, atual: 48, utilização: 107 },
  { area: 'Fachada', ideal: 32, atual: 28, utilização: 88 },
  { area: 'Instalações', ideal: 25, atual: 26, utilização: 104 },
  { area: 'Acabamentos', ideal: 38, atual: 35, utilização: 92 },
]

// ─── BOTTLENECK ANALYSIS ─────────────────────────────────────────────────────────
export const analiseGargalos = [
  { gargalo: 'Fachada - Disponibilidade fornecedor', impacto: 'crítico', diasDelay: 12, mitigacao: 'Em progresso' },
  { gargalo: 'Decisão cliente - Acabamentos', impacto: 'alto', diasDelay: 8, mitigacao: 'Reunião 28/02' },
  { gargalo: 'Liberação de áreas/canteiros', impacto: 'médio', diasDelay: 3, mitigacao: 'Cronograma revisado' },
  { gargalo: 'Mão de obra especializada', impacto: 'médio', diasDelay: 5, mitigacao: 'Contratações em andamento' },
]

// ─── DECISION CONVERSION RATE ────────────────────────────────────────────────────
export const taxaConversaoDecisao = {
  preConstruction: 92,
  emObra: 78,
  media: 85,
]

// ─── MATURITY LEVEL ──────────────────────────────────────────────────────────────
export const nivelMaturidade = {
  projeto: 'Torres Luminos - São Paulo',
  nivel: 4,
  descricao: 'Gestão Lean Integrada',
  indicadores: {
    planejamento: 4.5,
    execucao: 4.2,
    controle: 4.1,
    integracao: 4.3,
  },
}

// ─── OWNER'S PEACE OF MIND DATA ──────────────────────────────────────────────────
export const tranquilidadeProprietario = {
  statusGeral: 'Controlado',
  riscoCurrent: 'Baixo a Médio',
  previsaoEntrega: '2026-10-15',
  previsaoFinanceira: 'Dentro do orçado',
  proximasDecisoes: [
    { titulo: 'Aprovação de acabamentos premium', prazo: '28/02/2026', impacto: 'Orçamentário' },
    { titulo: 'Parecer ambiental finalizado', prazo: '10/03/2026', impacto: 'Cronograma' },
    { titulo: 'Confirmação timeline fachada', prazo: '15/03/2026', impacto: 'Prazo' },
  ],
  checklist: [
    { item: 'Estrutura blindada contra atrasos', status: true },
    { item: 'Financeiro com margem de segurança', status: true },
    { item: 'Risco operacional mitigado', status: true },
    { item: 'Cliente alinhado com expectativas', status: true },
    { item: 'Equipe dimensionada idealmente', status: false },
  ],
}

// ─── ALERTS & NOTIFICATIONS ──────────────────────────────────────────────────────
export const alertas = [
  { tipo: 'warning', msg: '⚠️ Fachada: 2 restrições em resolução - Decisão cliente + Entrega vidros' },
  { tipo: 'info', msg: 'ℹ️ PPC semanal: 94% - Excelente cumprimento do planejamento' },
  { tipo: 'success', msg: '✓ SPI = 1.08 - Projeto 8% adiantado no prazo' },
  { tipo: 'critical', msg: '🔴 Risco financeiro: Fornecedor estrutura subiu 3.5% em fev/26' },
]

// ─── FILTERS STATE ───────────────────────────────────────────────────────────────
export const filtrosDisponiveis = {
  obras: projects.map(p => ({ id: p.id, nome: p.nome })),
  fases: [
    { id: 'preconstructio', nome: 'Pré-Construção' },
    { id: 'execucao', nome: 'Execução' },
    { id: 'posentrega', nome: 'Pós-Entrega' },
  ],
  sistemasConstrutivos: [
    { id: 'estrutura', nome: 'Estrutura' },
    { id: 'fachada', nome: 'Fachada' },
    { id: 'instalacoes', nome: 'Instalações' },
    { id: 'acabamentos', nome: 'Acabamentos' },
    { id: 'geral', nome: 'Visão Geral' },
  ],
}
