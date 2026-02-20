import { AlertTriangle, AlertCircle, Info, CheckCircle2 } from 'lucide-react'
import { alerts } from '../data/mockData'
import clsx from 'clsx'

const config = {
  warning: {
    icon: AlertTriangle,
    bg: 'bg-yellow-400/10',
    border: 'border-yellow-400/20',
    icon_color: 'text-yellow-400',
  },
  error: {
    icon: AlertCircle,
    bg: 'bg-red-400/10',
    border: 'border-red-400/20',
    icon_color: 'text-red-400',
  },
  info: {
    icon: Info,
    bg: 'bg-blue-400/10',
    border: 'border-blue-400/20',
    icon_color: 'text-blue-400',
  },
  success: {
    icon: CheckCircle2,
    bg: 'bg-green-400/10',
    border: 'border-green-400/20',
    icon_color: 'text-green-400',
  },
}

export default function AlertsPanel() {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Alertas & Notificações</h3>
        <p className="text-xs text-gray-400">Atualizações do sistema</p>
      </div>
      <div className="space-y-2.5">
        {alerts.map((a, i) => {
          const c = config[a.tipo]
          const Icon = c.icon
          return (
            <div
              key={i}
              className={clsx(
                'flex items-start gap-3 rounded-lg border p-3',
                c.bg, c.border
              )}
            >
              <Icon className={clsx('mt-0.5 h-4 w-4 flex-shrink-0', c.icon_color)} />
              <p className="text-xs leading-relaxed text-gray-300">{a.msg}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
