import { CheckCircle2, AlertCircle, Calendar, DollarSign, ClipboardList } from 'lucide-react'
import clsx from 'clsx'

function StatusCard({ titulo, valor, icone: Icone, cor }) {
  const colorMap = {
    success: 'border-status-success/30 bg-status-success/10 text-status-success',
    warning: 'border-status-warning/30 bg-status-warning/10 text-status-warning',
    critical: 'border-mia-red/30 bg-mia-red/10 text-mia-red',
    info: 'border-status-info/30 bg-status-info/10 text-status-info',
    gold: 'border-mia-gold/30 bg-mia-gold/10 text-mia-gold',
  }

  return (
    <div className={clsx('rounded-lg border p-4', colorMap[cor] || colorMap.info)}>
      <div className="flex items-start gap-3">
        <Icone className="h-6 w-6 flex-shrink-0 mt-1" />
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-widest text-mia-light/70">{titulo}</p>
          <p className="mt-2 text-2xl font-light">{valor}</p>
        </div>
      </div>
    </div>
  )
}

export default function OwnersPeaceOfMindBlock({ tranquilidadeData }) {
  return (
    <section className="space-y-6">
      {/* Header */}
      <div className="border-b border-mia-dark/30 pb-4">
        <h1 className="text-3xl font-light tracking-tight text-mia-gold">
          ✨ Tranquilidade do Proprietário
        </h1>
        <p className="mt-2 text-sm text-mia-light/60">
          Visão simplificada e clara do progresso de sua obra de alto padrão
        </p>
      </div>

      {/* Key Status Indicators */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatusCard
          titulo="Status Geral"
          valor={tranquilidadeData.statusGeral}
          icone={CheckCircle2}
          cor="success"
        />
        <StatusCard
          titulo="Nível de Risco"
          valor={tranquilidadeData.riscoCurrent}
          icone={AlertCircle}
          cor="success"
        />
        <StatusCard
          titulo="Previsão Entrega"
          valor={new Date(tranquilidadeData.previsaoEntrega).toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' })}
          icone={Calendar}
          cor="gold"
        />
        <StatusCard
          titulo="Situação Financeira"
          valor={tranquilidadeData.previsaoFinanceira}
          icone={DollarSign}
          cor="success"
        />
      </div>

      {/* Próximas Decisões Estratégicas */}
      <div className="rounded-lg border border-mia-gold/20 bg-gradient-to-r from-mia-gold/5 to-transparent p-6">
        <h2 className="mb-4 text-lg font-light text-mia-gold">
          📋 Próximas Decisões Estratégicas
        </h2>
        <div className="space-y-3">
          {tranquilidadeData.proximasDecisoes.map((decisao, idx) => (
            <div key={idx} className="flex items-start gap-3 rounded border border-mia-gold/20 bg-mia-dark/40 p-3">
              <div className="flex-shrink-0 w-2 h-2 rounded-full bg-mia-gold mt-2" />
              <div className="flex-1">
                <p className="font-medium text-mia-light">{decisao.titulo}</p>
                <p className="mt-1 text-xs text-mia-light/60">
                  <span className="font-medium">Prazo:</span> {decisao.prazo}
                </p>
                <p className="text-xs text-mia-light/50">
                  <span className="font-medium">Impacto:</span> {decisao.impacto}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Executive Checklist */}
      <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-6">
        <h2 className="mb-4 text-lg font-light text-mia-light flex items-center gap-2">
          <ClipboardList className="h-5 w-5 text-mia-gold" />
          Checklist Executivo de Tranquilidade
        </h2>

        <div className="space-y-2">
          {tranquilidadeData.checklist.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 rounded border border-mia-dark/20 bg-mia-dark/40 p-3">
              <div className={clsx(
                'flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center',
                item.status
                  ? 'border-status-success bg-status-success/10'
                  : 'border-status-warning bg-status-warning/10'
              )}>
                {item.status && (
                  <CheckCircle2 className="h-4 w-4 text-status-success" />
                )}
              </div>
              <p className={clsx(
                'flex-1 text-sm',
                item.status ? 'text-mia-light' : 'text-mia-light/60'
              )}>
                {item.item}
              </p>
              {item.status ? (
                <span className="text-xs font-medium text-status-success">✓ Blindado</span>
              ) : (
                <span className="text-xs font-medium text-status-warning">⚠️ Em andamento</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Key Metrics Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-status-success/20 bg-status-success/5 p-4 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-status-success mb-2">Avanço Físico</p>
          <p className="text-3xl font-light text-status-success">52%</p>
          <p className="mt-2 text-xs text-mia-light/60">Conforme planejado</p>
        </div>

        <div className="rounded-lg border border-mia-gold/20 bg-mia-gold/5 p-4 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-mia-gold mb-2">Financeiro</p>
          <p className="text-3xl font-light text-mia-gold">R$ 45.5M</p>
          <p className="mt-2 text-xs text-mia-light/60">Orçado com margem</p>
        </div>

        <div className="rounded-lg border border-mia-light/20 bg-mia-light/5 p-4 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-mia-light/70 mb-2">Prazo</p>
          <p className="text-3xl font-light text-mia-light">+15 dias</p>
          <p className="mt-2 text-xs text-mia-light/60">Buffer de segurança</p>
        </div>
      </div>

      {/* Final Positioning Statement */}
      <div className="rounded-lg border border-mia-gold/20 bg-gradient-to-r from-mia-gold/5 via-transparent to-mia-dark/50 p-6 text-center">
        <div className="space-y-2">
          <p className="text-lg font-medium tracking-wide text-mia-gold">
            Precisão. Silêncio. Previsibilidade.
          </p>
          <p className="text-sm text-mia-light/70">
            Engenharia aplicada à tranquilidade do cliente.
          </p>
          <div className="mt-4 pt-4 border-t border-mia-gold/20">
            <p className="text-xs text-mia-light/60">
              🏗️ MIA Engenharia - Especialista em obras de alto padrão
            </p>
            <p className="text-xs text-mia-light/50 mt-1">
              Governança Patrimonial | Previsibilidade Absoluta | Qualidade Garantida
            </p>
          </div>
        </div>
      </div>

      {/* Contact & Support */}
      <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4 text-center">
        <p className="text-xs text-mia-light/70 mb-3">
          Para dúvidas ou mais informações sobre sua obra
        </p>
        <div className="flex flex-col gap-2 sm:flex-row sm:justify-center gap-3">
          <a href="mailto:projetos@miaengenharia.com.br" className="text-xs font-medium text-mia-gold hover:underline">
            📧 projetos@miaengenharia.com.br
          </a>
          <a href="tel:+551133334444" className="text-xs font-medium text-mia-gold hover:underline">
            📞 +55 (11) 3333-4444
          </a>
        </div>
      </div>
    </section>
  )
}
