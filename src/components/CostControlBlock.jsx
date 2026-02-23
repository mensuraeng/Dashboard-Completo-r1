import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, LineChartComposedChart, ComposedChart } from 'recharts'
import clsx from 'clsx'

function FinancialEvolutionChart({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Evolução Financeira Mensal</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorOrcamento" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C6A95E" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#C6A95E" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4F7E5E" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4F7E5E" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorComprometido" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#5B7A99" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#5B7A99" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
          <XAxis dataKey="mes" stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <YAxis stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #C6A95E', borderRadius: '8px', color: '#E6E2DC' }}
            formatter={(value) => `R$ ${(value / 1000000).toFixed(1)}M`}
            cursor={{ fill: 'rgba(198, 169, 94, 0.05)' }}
          />
          <Legend wrapperStyle={{ color: '#E6E2DC', fontSize: '12px' }} />
          <Area type="monotone" dataKey="orcamento" stroke="#C6A95E" strokeWidth={2} fillOpacity={1} fill="url(#colorOrcamento)" name="Orçamento" />
          <Area type="monotone" dataKey="real" stroke="#4F7E5E" strokeWidth={2} fillOpacity={1} fill="url(#colorReal)" name="Real" />
          <Area type="monotone" dataKey="comprometido" stroke="#5B7A99" strokeWidth={2} fillOpacity={1} fill="url(#colorComprometido)" name="Comprometido" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function CostBySystemChart({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Custo por Sistema Construtivo</h3>
      <ResponsiveContainer width="100%" height={280}>
        <ComposedChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
          <XAxis type="number" stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <YAxis type="category" dataKey="sistema" stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #C6A95E', borderRadius: '8px', color: '#E6E2DC' }}
            formatter={(value) => `R$ ${(value / 1000000).toFixed(1)}M`}
          />
          <Legend wrapperStyle={{ color: '#E6E2DC', fontSize: '12px' }} />
          <Bar dataKey="orcado" fill="#C6A95E" name="Orçado" />
          <Bar dataKey="real" fill="#4F7E5E" name="Real" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}

function ABCCurveChart({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Curva ABC Dinâmica - Pareto</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
          <XAxis dataKey="categoria" stroke="#E6E2DC" style={{ fontSize: '11px' }} angle={-45} height={80} />
          <YAxis stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #C6A95E', borderRadius: '8px', color: '#E6E2DC' }}
            formatter={(value) => `${value}%`}
          />
          <Legend wrapperStyle={{ color: '#E6E2DC', fontSize: '12px' }} />
          <Line type="monotone" dataKey="acumulado" stroke="#C6A95E" strokeWidth={3} dot={{ fill: '#C6A95E', r: 4 }} name="% Acumulado" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

function FinancialMetrics({ orcamentoBase, custoReal, custoComprometido, eac, vac, economia }) {
  const desvioPercentual = ((custoReal - orcamentoBase) / orcamentoBase * 100).toFixed(1)
  const margemRestante = (((orcamentoBase - custoComprometido) / orcamentoBase) * 100).toFixed(1)

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {/* Orçamento Base */}
      <div className="rounded-lg border border-mia-gold/20 bg-mia-dark/30 p-4">
        <p className="text-xs font-medium uppercase tracking-widest text-mia-light/60">Orçamento Base</p>
        <p className="mt-2 text-xl font-light text-mia-gold">R$ {(orcamentoBase / 1000000).toFixed(1)}M</p>
      </div>

      {/* Custo Real */}
      <div className={clsx(
        'rounded-lg border p-4',
        custoReal <= orcamentoBase * 0.95
          ? 'border-status-success/20 bg-status-success/5'
          : 'border-status-warning/20 bg-status-warning/5'
      )}>
        <p className="text-xs font-medium uppercase tracking-widest text-mia-light/60">Custo Real</p>
        <p className={clsx('mt-2 text-xl font-light', custoReal <= orcamentoBase * 0.95 ? 'text-status-success' : 'text-status-warning')}>
          R$ {(custoReal / 1000000).toFixed(1)}M
        </p>
      </div>

      {/* Custo Comprometido */}
      <div className="rounded-lg border border-status-info/20 bg-status-info/5 p-4">
        <p className="text-xs font-medium uppercase tracking-widest text-mia-light/60">Custo Comprometido</p>
        <p className="mt-2 text-xl font-light text-status-info">R$ {(custoComprometido / 1000000).toFixed(1)}M</p>
      </div>

      {/* Margem Restante */}
      <div className={clsx(
        'rounded-lg border p-4',
        parseFloat(margemRestante) > 15
          ? 'border-status-success/20 bg-status-success/5'
          : 'border-status-warning/20 bg-status-warning/5'
      )}>
        <p className="text-xs font-medium uppercase tracking-widest text-mia-light/60">Margem Restante</p>
        <p className={clsx('mt-2 text-xl font-light', parseFloat(margemRestante) > 15 ? 'text-status-success' : 'text-status-warning')}>
          {margemRestante}%
        </p>
      </div>
    </div>
  )
}

export default function CostControlBlock({
  orcamentoBase,
  custoReal,
  custoComprometido,
  financialData,
  costBySystemData,
  abcData,
  eac,
  vac,
  economia
}) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="border-b border-mia-dark/30 pb-4">
        <h2 className="text-2xl font-light tracking-tight text-mia-light">
          Controle de Custo - Orçamento 5D
        </h2>
        <p className="mt-2 text-sm text-mia-light/60">
          Análise financeira, Engenharia de Valor e Curva ABC
        </p>
      </div>

      {/* Key Financial Metrics */}
      <FinancialMetrics
        orcamentoBase={orcamentoBase}
        custoReal={custoReal}
        custoComprometido={custoComprometido}
        eac={eac}
        vac={vac}
        economia={economia}
      />

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <FinancialEvolutionChart data={financialData} />
        <CostBySystemChart data={costBySystemData} />
      </div>

      {/* ABC Curve */}
      <ABCCurveChart data={abcData} />

      {/* Engenharia de Valor Summary */}
      <div className="rounded-lg border border-mia-gold/20 bg-gradient-to-r from-mia-gold/5 to-transparent p-4">
        <h4 className="mb-3 text-sm font-medium uppercase tracking-wider text-mia-gold">Engenharia de Valor Realizada</h4>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="text-center">
            <p className="text-xs text-mia-light/60">Economia Técnica</p>
            <p className="mt-2 text-lg font-light text-mia-gold">R$ 2.65M</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-mia-light/60">% Redução</p>
            <p className="mt-2 text-lg font-light text-mia-gold">3.2%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-mia-light/60">Qualidade Mantida</p>
            <p className="mt-2 text-lg font-light text-status-success">✓ Sim</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-mia-light/60">Prazo Impactado</p>
            <p className="mt-2 text-lg font-light text-status-success">✓ Não</p>
          </div>
        </div>
      </div>
    </section>
  )
}
