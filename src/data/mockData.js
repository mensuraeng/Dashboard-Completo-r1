// ─── Revenue over last 12 months ──────────────────────────────────────────────
export const revenueData = [
  { month: 'Mar/25', receita: 187400, despesas: 112300, lucro: 75100 },
  { month: 'Abr/25', receita: 203200, despesas: 118900, lucro: 84300 },
  { month: 'Mai/25', receita: 195800, despesas: 114600, lucro: 81200 },
  { month: 'Jun/25', receita: 221500, despesas: 125400, lucro: 96100 },
  { month: 'Jul/25', receita: 234700, despesas: 131200, lucro: 103500 },
  { month: 'Ago/25', receita: 248900, despesas: 136800, lucro: 112100 },
  { month: 'Set/25', receita: 239300, despesas: 128500, lucro: 110800 },
  { month: 'Out/25', receita: 267800, despesas: 142100, lucro: 125700 },
  { month: 'Nov/25', receita: 291400, despesas: 158300, lucro: 133100 },
  { month: 'Dez/25', receita: 318600, despesas: 173200, lucro: 145400 },
  { month: 'Jan/26', receita: 274100, despesas: 148700, lucro: 125400 },
  { month: 'Fev/26', receita: 298500, despesas: 159400, lucro: 139100 },
]

// ─── Sales by channel ─────────────────────────────────────────────────────────
export const salesByChannel = [
  { canal: 'E-commerce', valor: 142300, pct: 38 },
  { canal: 'Loja Física', valor: 98700,  pct: 26 },
  { canal: 'Atacado',     valor: 79400,  pct: 21 },
  { canal: 'Afiliados',   valor: 45600,  pct: 12 },
  { canal: 'Outros',      valor: 11400,  pct: 3  },
]

// ─── Top products ─────────────────────────────────────────────────────────────
export const topProducts = [
  { produto: 'Notebook Pro X',  vendas: 1842, receita: 184200, estoque: 234, tendencia: 'up'   },
  { produto: 'Monitor 4K Ultra', vendas: 1327, receita: 132700, estoque: 89,  tendencia: 'up'   },
  { produto: 'Teclado Mec. RGB', vendas: 2981, receita: 89430,  estoque: 512, tendencia: 'stable'},
  { produto: 'SSD NVMe 1TB',     vendas: 3456, receita: 82944,  estoque: 341, tendencia: 'up'   },
  { produto: 'Headset Gamer',    vendas: 1204, receita: 72240,  estoque: 67,  tendencia: 'down' },
  { produto: 'Webcam Full HD',   vendas: 987,  receita: 39480,  estoque: 178, tendencia: 'stable'},
  { produto: 'Mouse Ergon.',     vendas: 2134, receita: 34144,  estoque: 423, tendencia: 'up'   },
]

// ─── Weekly visitors ──────────────────────────────────────────────────────────
export const weeklyVisitors = [
  { dia: 'Seg', usuarios: 4820, novos: 1340, recorrentes: 3480 },
  { dia: 'Ter', usuarios: 5210, novos: 1580, recorrentes: 3630 },
  { dia: 'Qua', usuarios: 4970, novos: 1420, recorrentes: 3550 },
  { dia: 'Qui', usuarios: 5640, novos: 1790, recorrentes: 3850 },
  { dia: 'Sex', usuarios: 6180, novos: 2140, recorrentes: 4040 },
  { dia: 'Sáb', usuarios: 3920, novos: 1620, recorrentes: 2300 },
  { dia: 'Dom', usuarios: 2870, novos: 980,  recorrentes: 1890 },
]

// ─── Recent orders ────────────────────────────────────────────────────────────
export const recentOrders = [
  { id: '#ORD-8821', cliente: 'Carlos Mendonça',    valor: 3480.00, status: 'Entregue',   data: '19/02/2026', avatar: 'CM' },
  { id: '#ORD-8820', cliente: 'Ana Paula Ferreira', valor: 1290.50, status: 'Em trânsito', data: '19/02/2026', avatar: 'AF' },
  { id: '#ORD-8819', cliente: 'Bruno Teixeira',     valor: 8740.00, status: 'Processando', data: '18/02/2026', avatar: 'BT' },
  { id: '#ORD-8818', cliente: 'Juliana Costa',      valor: 549.90,  status: 'Entregue',   data: '18/02/2026', avatar: 'JC' },
  { id: '#ORD-8817', cliente: 'Ricardo Alves',      valor: 2198.00, status: 'Cancelado',  data: '17/02/2026', avatar: 'RA' },
  { id: '#ORD-8816', cliente: 'Mariana Souza',      valor: 5620.00, status: 'Entregue',   data: '17/02/2026', avatar: 'MS' },
  { id: '#ORD-8815', cliente: 'Fernando Lima',      valor: 879.00,  status: 'Em trânsito', data: '16/02/2026', avatar: 'FL' },
]

// ─── KPI data ─────────────────────────────────────────────────────────────────
export const kpis = {
  receitaTotal:    { valor: 298500,  variacao: +12.4, periodo: 'vs. jan/26' },
  pedidos:         { valor: 1847,    variacao: +8.2,  periodo: 'vs. jan/26' },
  ticketMedio:     { valor: 161.61,  variacao: +3.9,  periodo: 'vs. jan/26' },
  clientes:        { valor: 14320,   variacao: +5.7,  periodo: 'vs. jan/26' },
  taxaConversao:   { valor: 3.84,    variacao: +0.31, periodo: 'vs. jan/26' },
  nps:             { valor: 72,      variacao: +4,    periodo: 'vs. jan/26' },
}

// ─── Geographic sales ─────────────────────────────────────────────────────────
export const salesByRegion = [
  { regiao: 'Sudeste', valor: 134300, pct: 45 },
  { regiao: 'Sul',     valor: 71600,  pct: 24 },
  { regiao: 'Nordeste', valor: 53700, pct: 18 },
  { regiao: 'Centro-Oeste', valor: 23800, pct: 8 },
  { regiao: 'Norte',   valor: 15100,  pct: 5  },
]

// ─── Alert notifications ───────────────────────────────────────────────────────
export const alerts = [
  { tipo: 'warning', msg: 'Estoque crítico: Headset Gamer (67 un. restantes)' },
  { tipo: 'error',   msg: 'Taxa de rejeição do checkout subiu 2.3% hoje' },
  { tipo: 'info',    msg: 'Campanha "Fev/26" atinge 87% da meta de vendas' },
  { tipo: 'success', msg: 'SLA de entrega: 97.2% no prazo este mês' },
]
