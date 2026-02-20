import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import clsx from 'clsx'

function formatValue(valor, tipo) {
  if (tipo === 'currency') return `R$ ${valor.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
  if (tipo === 'percent') return `${valor.toFixed(2)}%`
  if (tipo === 'nps') return valor.toString()
  return valor.toLocaleString('pt-BR')
}

export default function KpiCard({ titulo, valor, variacao, periodo, tipo, icon: Icon, cor }) {
  const isPositive = variacao > 0
  const isNeutral  = variacao === 0

  const colorMap = {
    blue:   'from-blue-600/20 to-blue-600/5 border-blue-500/30',
    green:  'from-green-600/20 to-green-600/5 border-green-500/30',
    purple: 'from-purple-600/20 to-purple-600/5 border-purple-500/30',
    orange: 'from-orange-600/20 to-orange-600/5 border-orange-500/30',
    teal:   'from-teal-600/20 to-teal-600/5 border-teal-500/30',
    pink:   'from-pink-600/20 to-pink-600/5 border-pink-500/30',
  }

  const iconColorMap = {
    blue:   'bg-blue-500/20 text-blue-400',
    green:  'bg-green-500/20 text-green-400',
    purple: 'bg-purple-500/20 text-purple-400',
    orange: 'bg-orange-500/20 text-orange-400',
    teal:   'bg-teal-500/20 text-teal-400',
    pink:   'bg-pink-500/20 text-pink-400',
  }

  return (
    <div className={clsx(
      'relative rounded-xl border bg-gradient-to-br p-5 transition-all hover:scale-[1.02] hover:shadow-lg',
      colorMap[cor] || colorMap.blue
    )}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">{titulo}</p>
          <p className="mt-2 text-2xl font-bold text-white">{formatValue(valor, tipo)}</p>
          <div className="mt-2 flex items-center gap-1.5">
            {isNeutral ? (
              <Minus className="h-3.5 w-3.5 text-gray-400" />
            ) : isPositive ? (
              <TrendingUp className="h-3.5 w-3.5 text-green-400" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5 text-red-400" />
            )}
            <span className={clsx(
              'text-xs font-semibold',
              isNeutral ? 'text-gray-400' : isPositive ? 'text-green-400' : 'text-red-400'
            )}>
              {isPositive ? '+' : ''}{variacao}{tipo === 'nps' ? ' pts' : '%'}
            </span>
            <span className="text-xs text-gray-500">{periodo}</span>
          </div>
        </div>
        {Icon && (
          <div className={clsx('rounded-lg p-2.5', iconColorMap[cor] || iconColorMap.blue)}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  )
}
