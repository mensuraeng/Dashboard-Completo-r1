import { AlertCircle, CheckCircle2, TrendingUp, TrendingDown } from 'lucide-react'
import clsx from 'clsx'

function ExecutiveKpiCard({ titulo, valor, meta, tipo, status, subtitulo }) {
  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'border-status-success/40 bg-gradient-to-br from-status-success/10 to-status-success/5'
      case 'warning':
        return 'border-status-warning/40 bg-gradient-to-br from-status-warning/10 to-status-warning/5'
      case 'critical':
        return 'border-mia-red/40 bg-gradient-to-br from-mia-red/10 to-mia-red/5'
      default:
        return 'border-mia-gold/30 bg-gradient-to-br from-mia-gold/5 to-transparent'
    }
  }

  const getStatusIcon = (status) => {
    if (status === 'success') return <CheckCircle2 className="h-4 w-4 text-status-success" />
    if (status === 'warning') return <AlertCircle className="h-4 w-4 text-status-warning" />
    if (status === 'critical') return <AlertCircle className="h-4 w-4 text-mia-red" />
    return null
  }

  const getValueDisplay = () => {
    if (tipo === 'percent') return `${valor}%`
    if (tipo === 'currency') {
      return `R$ ${(valor / 1000000).toFixed(1)}M`
    }
    if (tipo === 'days') return `${valor} dias`
    if (tipo === 'decimal') return valor.toFixed(1)
    return valor
  }

  const getMeta = () => {
    if (!meta) return null
    if (tipo === 'percent') return `Meta: ${meta}%`
    if (tipo === 'decimal') return `Meta: ${meta.toFixed(1)}`
    return null
  }

  return (
    <div className={clsx(
      'relative rounded-lg border p-4 transition-all hover:shadow-md',
      getStatusColor(status)
    )}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 space-y-1">
          <p className="text-xs font-medium uppercase tracking-widest text-mia-light/60">{titulo}</p>
          <p className="text-2xl font-light tracking-tight text-mia-light">{getValueDisplay()}</p>
          {subtitulo && <p className="text-xs text-mia-light/50">{subtitulo}</p>}
          {getMeta() && <p className="text-xs text-mia-gold">{getMeta()}</p>}
        </div>
        <div className="flex-shrink-0">
          {getStatusIcon(status)}
        </div>
      </div>
    </div>
  )
}

export default function ExecutiveOverviewBlock({ kpis, projectName }) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="border-b border-mia-dark/30 pb-4">
        <h1 className="text-3xl font-light tracking-tight text-mia-light">
          Visão Geral Executiva
        </h1>
        <p className="mt-2 text-sm text-mia-light/60">
          Indicadores principais de previsibilidade e governança
        </p>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <ExecutiveKpiCard
          titulo="Avanço Físico Real"
          valor={kpis.progressoFisico.valor}
          meta={kpis.progressoFisico.meta}
          tipo="percent"
          status={kpis.progressoFisico.status}
          subtitulo={`Planejado: ${kpis.progressoFisico.meta}%`}
        />
        <ExecutiveKpiCard
          titulo="SPI (Schedule)"
          valor={kpis.spi.valor}
          tipo="decimal"
          status={kpis.spi.status}
          subtitulo={kpis.spi.interpretacao}
        />
        <ExecutiveKpiCard
          titulo="CPI (Custo)"
          valor={kpis.cpi.valor}
          tipo="decimal"
          status={kpis.cpi.status}
          subtitulo={kpis.cpi.interpretacao}
        />
        <ExecutiveKpiCard
          titulo="Desvio de Prazo"
          valor={kpis.desvioTempo.valor}
          tipo="days"
          status={kpis.desvioTempo.status}
          subtitulo={kpis.desvioTempo.valor === 0 ? 'No prazo' : kpis.desvioTempo.valor > 0 ? 'Atrasado' : 'Adiantado'}
        />
        <ExecutiveKpiCard
          titulo="Desvio Orçamentário"
          valor={kpis.desvioOrcamento.valor}
          tipo="percent"
          status={kpis.desvioOrcamento.status}
          subtitulo={parseFloat(kpis.desvioOrcamento.valor) >= 0 ? 'Acima do orçado' : 'Abaixo do orçado'}
        />
        <ExecutiveKpiCard
          titulo="Margem de Segurança"
          valor={kpis.margemSeguranca.valor}
          tipo="percent"
          status={kpis.margemSeguranca.status}
          subtitulo="Disponível"
        />
        <ExecutiveKpiCard
          titulo="Número 19"
          valor={kpis.number19.valor}
          tipo="decimal"
          status={kpis.number19.status}
          subtitulo="Integração Operacional"
        />
        <ExecutiveKpiCard
          titulo="Atividades Prontas"
          valor={kpis.atividadeProntas.valor}
          meta={kpis.atividadeProntas.meta}
          tipo="percent"
          status={kpis.atividadeProntas.status}
          subtitulo={`Alvo: ${kpis.atividadeProntas.meta}%`}
        />
      </div>

      {/* Summary Footer */}
      <div className="mt-6 rounded-lg border border-mia-gold/20 bg-gradient-to-r from-mia-gold/5 to-transparent p-4">
        <p className="text-sm text-mia-light/80">
          <span className="font-medium text-mia-gold">Precisão. Silêncio. Previsibilidade.</span>
          <br />
          <span className="text-xs text-mia-light/60">
            Engenharia aplicada à tranquilidade do cliente.
          </span>
        </p>
      </div>
    </section>
  )
}
