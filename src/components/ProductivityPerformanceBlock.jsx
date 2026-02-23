import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'
import { AlertCircle, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

function ProductivityChart({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Produtividade por Equipe</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
          <XAxis dataKey="equipe" stroke="#E6E2DC" style={{ fontSize: '11px' }} angle={-45} height={80} />
          <YAxis stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #C6A95E', borderRadius: '8px', color: '#E6E2DC' }}
          />
          <Legend wrapperStyle={{ color: '#E6E2DC', fontSize: '12px' }} />
          <Bar dataKey="planejado" fill="#C6A95E" name="Planejado" />
          <Bar dataKey="realizado" fill="#4F7E5E" name="Realizado" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function WasteAndReworkChart({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Desperdício & Retrabalho - Tendência</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
          <XAxis dataKey="periodo" stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <YAxis stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #C6A95E', borderRadius: '8px', color: '#E6E2DC' }}
            formatter={(value) => `${value}%`}
          />
          <Legend wrapperStyle={{ color: '#E6E2DC', fontSize: '12px' }} />
          <Line type="monotone" dataKey="desperdicio" stroke="#D4A574" strokeWidth={2} dot={{ fill: '#D4A574', r: 3 }} name="Desperdício %" />
          <Line type="monotone" dataKey="retrabalho" stroke="#5B7A99" strokeWidth={2} dot={{ fill: '#5B7A99', r: 3 }} name="Retrabalho %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

function LeanPerformanceChart({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Índice Lean de Fluxo de Valor</h3>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
          <XAxis dataKey="semana" stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <YAxis stroke="#E6E2DC" style={{ fontSize: '12px' }} domain={[0, 100]} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #C6A95E', borderRadius: '8px', color: '#E6E2DC' }}
            formatter={(value) => `${value}%`}
          />
          <Legend wrapperStyle={{ color: '#E6E2DC', fontSize: '12px' }} />
          <Line type="monotone" dataKey="fluxoValor" stroke="#4F7E5E" strokeWidth={2} dot={{ fill: '#4F7E5E', r: 3 }} name="Fluxo de Valor %" />
          <Line type="monotone" dataKey="fluxoAcoes" stroke="#C6A95E" strokeWidth={2} dot={{ fill: '#C6A95E', r: 3 }} name="Fluxo de Ações %" />
          <Line type="monotone" dataKey="eficienciaGeral" stroke="#5B7A99" strokeWidth={2} dot={{ fill: '#5B7A99', r: 3 }} name="Eficiência Geral %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

function TeamDimensionTable({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Dimensionamento de Equipes</h3>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-mia-dark/50">
              <th className="px-4 py-3 text-left font-medium text-mia-light/60">Área</th>
              <th className="px-4 py-3 text-center font-medium text-mia-light/60">Ideal</th>
              <th className="px-4 py-3 text-center font-medium text-mia-light/60">Atual</th>
              <th className="px-4 py-3 text-center font-medium text-mia-light/60">Utilização</th>
            </tr>
          </thead>
          <tbody className="space-y-1">
            {data.map((item) => {
              const status = item.utilização <= 100 ? 'success' : item.utilização <= 110 ? 'warning' : 'critical'
              const statusColor = status === 'success' ? 'text-status-success' : status === 'warning' ? 'text-status-warning' : 'text-mia-red'

              return (
                <tr key={item.area} className="border-b border-mia-dark/20 hover:bg-mia-dark/50 transition-colors">
                  <td className="px-4 py-3 text-mia-light/80">{item.area}</td>
                  <td className="px-4 py-3 text-center text-mia-light/70">{item.ideal}</td>
                  <td className="px-4 py-3 text-center text-mia-light/70">{item.atual}</td>
                  <td className={clsx('px-4 py-3 text-center font-medium', statusColor)}>
                    {item.utilização}%
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function BottleneckAnalysis({ data }) {
  const getImpactColor = (impacto) => {
    switch (impacto) {
      case 'crítico':
        return 'border-mia-red/40 bg-mia-red/10 text-mia-red'
      case 'alto':
        return 'border-status-warning/40 bg-status-warning/10 text-status-warning'
      case 'médio':
        return 'border-status-info/40 bg-status-info/10 text-status-info'
      default:
        return 'border-mia-light/20 bg-mia-light/5 text-mia-light/80'
    }
  }

  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Análise de Gargalos</h3>

      <div className="space-y-3">
        {data.map((gargalo, idx) => (
          <div key={idx} className={clsx('rounded border p-3', getImpactColor(gargalo.impacto))}>
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1">
                <p className="font-medium text-mia-light">{gargalo.gargalo}</p>
              </div>
              <span className="text-xs font-medium whitespace-nowrap">
                {gargalo.diasDelay > 0 && `+${gargalo.diasDelay}d`}
              </span>
            </div>
            <p className="text-xs text-mia-light/70 mb-2">
              <span className="font-medium">Mitigação:</span> {gargalo.mitigacao}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

function DecisionConversionMetrics({ taxaConversao }) {
  return (
    <div className="rounded-lg border border-mia-gold/20 bg-mia-dark/30 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Taxa de Conversão de Decisões</h3>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div>
          <p className="text-xs text-mia-light/60 mb-2">Pré-Construção</p>
          <div className="relative h-24 flex items-center justify-center">
            <div className="absolute w-20 h-20 rounded-full border-4 border-mia-gold/30 flex items-center justify-center">
              <div className="text-xl font-light text-mia-gold">{taxaConversao.preConstruction}%</div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs text-mia-light/60 mb-2">Em Obra</p>
          <div className="relative h-24 flex items-center justify-center">
            <div className="absolute w-20 h-20 rounded-full border-4 border-status-warning/40 flex items-center justify-center">
              <div className="text-xl font-light text-status-warning">{taxaConversao.emObra}%</div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-xs text-mia-light/60 mb-2">Média Geral</p>
          <div className="relative h-24 flex items-center justify-center">
            <div className="absolute w-20 h-20 rounded-full border-4 border-status-success/40 flex items-center justify-center">
              <div className="text-xl font-light text-status-success">{taxaConversao.media}%</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ProductivityPerformanceBlock({
  produtividadeData,
  wasteReworkData,
  leanData,
  teamData,
  bottleneckData,
  decisionConversionData
}) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="border-b border-mia-dark/30 pb-4">
        <h2 className="text-2xl font-light tracking-tight text-mia-light">
          Produtividade & Performance Operacional
        </h2>
        <p className="mt-2 text-sm text-mia-light/60">
          Rendimento, Lean Performance e Otimização de Equipes
        </p>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ProductivityChart data={produtividadeData} />
        <WasteAndReworkChart data={wasteReworkData} />
      </div>

      {/* Lean Performance */}
      <LeanPerformanceChart data={leanData} />

      {/* Decision Conversion Metrics */}
      <DecisionConversionMetrics taxaConversao={decisionConversionData} />

      {/* Team Dimensioning */}
      <TeamDimensionTable data={teamData} />

      {/* Bottleneck Analysis */}
      <BottleneckAnalysis data={bottleneckData} />

      {/* Productivity Indicators Summary */}
      <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
        <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Indicadores de Produtividade</h3>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { nome: 'Variabilidade Média', valor: '4.8%', status: 'success' },
            { nome: 'Desperdício', valor: '1.8%', status: 'success' },
            { nome: 'Retrabalho', valor: '0.9%', status: 'success' },
            { nome: 'Eficiência Lean', valor: '92%', status: 'success' },
            { nome: 'Utilização', valor: '97%', status: 'success' },
            { nome: 'Índice Fluxo', valor: '93%', status: 'success' },
          ].map((item) => (
            <div key={item.nome} className="text-center">
              <p className="text-xs text-mia-light/60 mb-1">{item.nome}</p>
              <p className={clsx(
                'text-lg font-light',
                item.status === 'success' ? 'text-status-success' : 'text-status-warning'
              )}>
                {item.valor}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
