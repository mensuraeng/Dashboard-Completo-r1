import { AlertCircle, TrendingUp } from 'lucide-react'
import clsx from 'clsx'

function RiskHeatMap({ risks }) {
  // Create 5x5 matrix
  const matrix = Array.from({ length: 5 }, () => Array(5).fill(null))

  risks.forEach((risk) => {
    const row = 4 - (risk.imp - 1) // Reverse for display (5 at top)
    const col = risk.prob - 1
    if (!matrix[row][col]) matrix[row][col] = []
    matrix[row][col].push(risk)
  })

  const getRiskColor = (risks) => {
    if (!risks) return 'bg-mia-dark/30'

    // Calculate average exposure
    const maxScore = 25
    const avgScore = risks.reduce((sum, r) => sum + (r.prob * r.imp), 0) / risks.length

    if (avgScore >= 15) return 'bg-mia-red/40 border border-mia-red/60'
    if (avgScore >= 9) return 'bg-status-warning/30 border border-status-warning/50'
    if (avgScore >= 6) return 'bg-status-info/20 border border-status-info/40'
    return 'bg-status-success/20 border border-status-success/40'
  }

  const impactLabels = ['Crítico', 'Alto', 'Médio', 'Baixo', 'Mínimo']
  const probLabels = ['Mínima', 'Baixa', 'Média', 'Alta', 'Crítica']

  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Matriz de Risco 5x5 (Probabilidade x Impacto)</h3>

      <div className="overflow-x-auto">
        <div className="min-w-max">
          {/* Header with probability labels */}
          <div className="flex">
            <div className="w-24" />
            {probLabels.map((label, idx) => (
              <div key={idx} className="w-24 text-center text-xs font-medium text-mia-light/60">
                {label}
              </div>
            ))}
          </div>

          {/* Matrix rows */}
          {matrix.map((row, rowIdx) => (
            <div key={rowIdx} className="flex">
              <div className="w-24 flex items-center justify-center text-xs font-medium text-mia-light/60 border-r border-mia-dark/30">
                {impactLabels[rowIdx]}
              </div>
              {row.map((cell, colIdx) => (
                <div
                  key={`${rowIdx}-${colIdx}`}
                  className={clsx(
                    'relative w-24 h-24 p-1 border-l border-b border-mia-dark/30 cursor-pointer hover:opacity-80 transition-opacity',
                    getRiskColor(cell)
                  )}
                  title={cell ? cell.map(r => r.nome).join(', ') : ''}
                >
                  {cell && (
                    <div className="text-xs text-mia-light/70 font-medium text-center">
                      {cell.length}
                      {cell.length > 0 && <div className="text-xs text-mia-light/50 mt-1">risco{cell.length > 1 ? 's' : ''}</div>}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-mia-red/40" />
          <span className="text-mia-light/60">Crítico (15+)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-status-warning/30" />
          <span className="text-mia-light/60">Alto (9-14)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-status-info/20" />
          <span className="text-mia-light/60">Médio (6-8)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 rounded bg-status-success/20" />
          <span className="text-mia-light/60">Baixo (<6)</span>
        </div>
      </div>
    </div>
  )
}

function Top10RisksTable({ risks }) {
  const statusColors = {
    'Monitorado': 'bg-status-info/10 border-status-info/30 text-status-info',
    'Mitigado': 'bg-status-success/10 border-status-success/30 text-status-success',
    'Prevenido': 'bg-status-success/10 border-status-success/30 text-status-success',
    'Contingenciado': 'bg-status-warning/10 border-status-warning/30 text-status-warning',
    'Controlado': 'bg-status-success/10 border-status-success/30 text-status-success',
    'Hedge': 'bg-mia-gold/10 border-mia-gold/30 text-mia-gold',
  }

  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Top 10 Riscos - Monitoramento Contínuo</h3>

      <div className="space-y-2">
        {risks.map((risco) => (
          <div key={risco.rank} className="flex items-center justify-between gap-3 rounded border border-mia-dark/20 bg-mia-dark/20 p-3 hover:bg-mia-dark/40 transition-colors">
            <div className="flex items-center gap-3 flex-1">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-mia-gold/20 flex items-center justify-center text-xs font-bold text-mia-gold">
                {risco.rank}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-mia-light truncate">{risco.risco}</p>
                <p className="text-xs text-mia-light/50">
                  Prob: {risco.prob}/5 | Impacto: {risco.imp}/5 | Exposição: {risco.expor}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <div className="text-right">
                <p className="text-xs text-mia-light/60">Potencial</p>
                <p className="text-sm font-light text-mia-gold">R$ {(risco.potencial / 1000000).toFixed(1)}M</p>
              </div>
              <span className={clsx(
                'rounded border px-2 py-1 text-xs font-medium whitespace-nowrap',
                statusColors[risco.status] || statusColors['Monitorado']
              )}>
                {risco.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MitigationPlan({ plan }) {
  const statusColors = {
    'Em Execução': 'bg-status-warning/10 border-status-warning/30 text-status-warning',
    'Ativo': 'bg-status-info/10 border-status-info/30 text-status-info',
    'Implementado': 'bg-status-success/10 border-status-success/30 text-status-success',
  }

  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Plano de Mitigação</h3>

      <div className="space-y-3">
        {plan.map((item, idx) => (
          <div key={idx} className="rounded border border-mia-dark/20 bg-mia-dark/20 p-3">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex-1">
                <p className="text-sm font-medium text-mia-light">{item.risco}</p>
              </div>
              <span className={clsx(
                'rounded border px-2 py-1 text-xs font-medium whitespace-nowrap',
                statusColors[item.status] || statusColors['Ativo']
              )}>
                {item.status}
              </span>
            </div>

            <div className="space-y-1 mb-2">
              <p className="text-xs text-mia-light/70">
                <span className="font-medium">Ação:</span> {item.acao}
              </p>
              <p className="text-xs text-mia-light/70">
                <span className="font-medium">Responsável:</span> {item.responsavel}
              </p>
              <p className="text-xs text-mia-light/70">
                <span className="font-medium">Prazo:</span> {item.prazo}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function RiskExposureIndex({ risks }) {
  const totalExposure = risks.reduce((sum, r) => sum + (r.prob * r.imp * r.valor), 0)
  const avgExposure = (totalExposure / risks.length) / 1000000

  const exposureLevel = avgExposure > 50 ? 'critical' : avgExposure > 30 ? 'warning' : 'success'
  const exposureText = avgExposure > 50 ? 'Crítica' : avgExposure > 30 ? 'Elevada' : 'Controlada'

  return (
    <div className={clsx(
      'rounded-lg border p-4',
      exposureLevel === 'critical'
        ? 'border-mia-red/40 bg-mia-red/10'
        : exposureLevel === 'warning'
          ? 'border-status-warning/40 bg-status-warning/10'
          : 'border-status-success/40 bg-status-success/10'
    )}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-mia-light/60">Índice de Exposição ao Risco</p>
          <p className={clsx(
            'mt-2 text-2xl font-light',
            exposureLevel === 'critical'
              ? 'text-mia-red'
              : exposureLevel === 'warning'
                ? 'text-status-warning'
                : 'text-status-success'
          )}>
            {exposureText}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-mia-light/60 mb-2">Risco Financeiro Potencial</p>
          <p className="text-xl font-light text-mia-gold">
            R$ {totalExposure.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function RiskManagementBlock({ riskMatrix, top10Risks, mitigationPlan }) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="border-b border-mia-dark/30 pb-4">
        <h2 className="text-2xl font-light tracking-tight text-mia-light">
          Gestão de Riscos - Governança Patrimonial
        </h2>
        <p className="mt-2 text-sm text-mia-light/60">
          Matriz 5x5, Top 10 Riscos e Plano de Mitigação
        </p>
      </div>

      {/* Risk Exposure Index */}
      <RiskExposureIndex risks={riskMatrix} />

      {/* Risk Heat Map */}
      <RiskHeatMap risks={riskMatrix} />

      {/* Top 10 Risks */}
      <Top10RisksTable risks={top10Risks} />

      {/* Mitigation Plan */}
      <MitigationPlan plan={mitigationPlan} />

      {/* Risk Categories Breakdown */}
      <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
        <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Riscos por Categoria</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { categoria: 'Técnico', count: 3, color: 'bg-status-info/20 border-status-info/30' },
            { categoria: 'Logístico', count: 1, color: 'bg-status-warning/20 border-status-warning/30' },
            { categoria: 'Fornecedor', count: 3, color: 'bg-mia-gold/20 border-mia-gold/30' },
            { categoria: 'Projeto', count: 1, color: 'bg-status-info/20 border-status-info/30' },
            { categoria: 'Jurídico', count: 1, color: 'bg-mia-red/20 border-mia-red/30' },
            { categoria: 'Climático', count: 1, color: 'bg-status-warning/20 border-status-warning/30' },
          ].map((item) => (
            <div key={item.categoria} className={clsx('rounded border p-3 text-center', item.color)}>
              <p className="text-xs font-medium text-mia-light/80">{item.categoria}</p>
              <p className="mt-1 text-lg font-light text-mia-light">{item.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
