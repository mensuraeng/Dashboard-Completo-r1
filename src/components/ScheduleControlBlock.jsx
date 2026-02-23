import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { AlertCircle, CheckCircle2, Clock } from 'lucide-react'
import clsx from 'clsx'

function SCurveChart({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Curva S - Previsto vs Realizado</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPrevisto" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#C6A95E" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#C6A95E" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorRealizado" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4F7E5E" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#4F7E5E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
          <XAxis dataKey="mes" stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <YAxis stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #C6A95E', borderRadius: '8px', color: '#E6E2DC' }}
            cursor={{ fill: 'rgba(198, 169, 94, 0.05)' }}
          />
          <Legend wrapperStyle={{ color: '#E6E2DC' }} />
          <Area type="monotone" dataKey="previsto" stroke="#C6A95E" strokeWidth={2} fillOpacity={1} fill="url(#colorPrevisto)" />
          <Area type="monotone" dataKey="realizado" stroke="#4F7E5E" strokeWidth={2} fillOpacity={1} fill="url(#colorRealizado)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

function PPCChart({ data }) {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">PPC - Percent Plan Complete (Lean)</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
          <XAxis dataKey="semana" stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <YAxis stroke="#E6E2DC" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #C6A95E', borderRadius: '8px', color: '#E6E2DC' }}
          />
          <Legend wrapperStyle={{ color: '#E6E2DC' }} />
          <Bar dataKey="planejado" fill="#C6A95E" name="Planejado" />
          <Bar dataKey="realizado" fill="#4F7E5E" name="Realizado" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

function CriticalActivitiesTable({ activities }) {
  const statusColors = {
    'Concluído': 'bg-status-success/10 border-status-success/30 text-status-success',
    'Em Execução': 'bg-mia-gold/10 border-mia-gold/30 text-mia-gold',
    'Aguardando Liberação': 'bg-status-warning/10 border-status-warning/30 text-status-warning',
    'Em Planejamento': 'bg-status-info/10 border-status-info/30 text-status-info',
    'Não Iniciado': 'bg-mia-dark/20 border-mia-light/20 text-mia-light/60',
  }

  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Atividades Críticas - Caminho Crítico</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-mia-dark/50">
              <th className="px-3 py-3 text-left font-medium text-mia-light/60">Atividade</th>
              <th className="px-3 py-3 text-left font-medium text-mia-light/60">Responsável</th>
              <th className="px-3 py-3 text-center font-medium text-mia-light/60">Progresso</th>
              <th className="px-3 py-3 text-left font-medium text-mia-light/60">Restrição</th>
              <th className="px-3 py-3 text-center font-medium text-mia-light/60">Liberação</th>
              <th className="px-3 py-3 text-center font-medium text-mia-light/60">Impacto</th>
              <th className="px-3 py-3 text-center font-medium text-mia-light/60">Status</th>
            </tr>
          </thead>
          <tbody className="space-y-1">
            {activities.map((atividade) => (
              <tr key={atividade.id} className="border-b border-mia-dark/20 hover:bg-mia-dark/50 transition-colors">
                <td className="px-3 py-3 text-mia-light/80">{atividade.nome}</td>
                <td className="px-3 py-3 text-mia-light/70">{atividade.responsavel}</td>
                <td className="px-3 py-3 text-center">
                  <div className="flex items-center justify-center gap-1">
                    <div className="h-1 w-20 rounded-full bg-mia-dark/50">
                      <div
                        className="h-full rounded-full bg-mia-gold"
                        style={{ width: `${atividade.progressoReal}%` }}
                      />
                    </div>
                    <span className="text-mia-light/60">{atividade.progressoReal}%</span>
                  </div>
                </td>
                <td className="px-3 py-3 text-mia-light/70">
                  {atividade.restricao === 'Nenhuma' ? (
                    <span className="text-status-success">✓ Nenhuma</span>
                  ) : (
                    <span className="text-status-warning text-xs">{atividade.restricao}</span>
                  )}
                </td>
                <td className="px-3 py-3 text-center">
                  <span className={clsx(
                    'inline-block rounded px-2 py-1 text-xs font-medium',
                    atividade.statusLiberacao === 'Liberado'
                      ? 'bg-status-success/20 text-status-success'
                      : 'bg-status-warning/20 text-status-warning'
                  )}>
                    {atividade.statusLiberacao}
                  </span>
                </td>
                <td className="px-3 py-3 text-center">
                  {atividade.impactoDias > 0 ? (
                    <span className="text-status-warning font-medium">+{atividade.impactoDias}d</span>
                  ) : (
                    <span className="text-status-success">-</span>
                  )}
                </td>
                <td className="px-3 py-3 text-center">
                  <span className={clsx(
                    'inline-block rounded border px-2 py-1 text-xs font-medium',
                    statusColors[atividade.status] || statusColors['Não Iniciado']
                  )}>
                    {atividade.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function LookAhead({ lookAheadData }) {
  const getSemaforoColor = (semaforo) => {
    switch (semaforo) {
      case 'green': return 'bg-status-success/20 border-status-success/40'
      case 'yellow': return 'bg-status-warning/20 border-status-warning/40'
      case 'red': return 'bg-mia-red/20 border-mia-red/40'
      default: return 'bg-mia-dark/20 border-mia-dark/40'
    }
  }

  const getSemaforoIndicator = (semaforo) => {
    switch (semaforo) {
      case 'green': return 'bg-status-success'
      case 'yellow': return 'bg-status-warning'
      case 'red': return 'bg-mia-red'
      default: return 'bg-mia-light/30'
    }
  }

  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-mia-light">Look Ahead - Próximos 15 Dias</h3>
      <div className="space-y-3">
        {lookAheadData.map((semana, idx) => (
          <div key={idx} className={clsx('rounded border p-3', getSemaforoColor(semana.semaforo))}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-2">
                  <div className={clsx('h-3 w-3 rounded-full', getSemaforoIndicator(semana.semaforo))} />
                  <h4 className="font-medium text-mia-light">{semana.semana}</h4>
                </div>
                <p className="text-sm text-mia-light/70">{semana.descricao}</p>
                <div className="flex gap-4 text-xs text-mia-light/60">
                  <span>📋 {semana.atividades} atividades</span>
                  <span>⚠️ {semana.restricoesAbertas} restrições</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ScheduleControlBlock({ sCurveData, ppcData, activities, lookAheadData }) {
  return (
    <section className="space-y-4">
      {/* Header */}
      <div className="border-b border-mia-dark/30 pb-4">
        <h2 className="text-2xl font-light tracking-tight text-mia-light">
          Controle de Prazo - Planejamento Avançado
        </h2>
        <p className="mt-2 text-sm text-mia-light/60">
          Curva S, Takt Time, Atividades Críticas e Look Ahead 15 dias
        </p>
      </div>

      {/* Main Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SCurveChart data={sCurveData} />
        <PPCChart data={ppcData} />
      </div>

      {/* Look Ahead */}
      <LookAhead lookAheadData={lookAheadData} />

      {/* Critical Activities */}
      <CriticalActivitiesTable activities={activities} />
    </section>
  )
}
