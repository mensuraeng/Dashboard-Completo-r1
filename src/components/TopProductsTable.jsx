import { topProducts } from '../data/mockData'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import clsx from 'clsx'

export default function TopProductsTable() {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Top Produtos</h3>
        <p className="text-xs text-gray-400">Por receita — fev/26</p>
      </div>
      <div className="space-y-2">
        {topProducts.map((p, i) => (
          <div
            key={p.produto}
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-gray-800/50"
          >
            <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-gray-800 text-xs font-bold text-gray-400">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-medium text-gray-100">{p.produto}</p>
              <p className="text-xs text-gray-500">{p.vendas.toLocaleString('pt-BR')} un. vendidas</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold text-white">
                R$ {p.receita.toLocaleString('pt-BR')}
              </p>
              <p className={clsx(
                'flex items-center justify-end gap-0.5 text-xs',
                p.tendencia === 'up'     ? 'text-green-400' :
                p.tendencia === 'down'   ? 'text-red-400'   : 'text-gray-500'
              )}>
                {p.tendencia === 'up'   && <TrendingUp className="h-3 w-3" />}
                {p.tendencia === 'down' && <TrendingDown className="h-3 w-3" />}
                {p.tendencia === 'stable' && <Minus className="h-3 w-3" />}
                {p.estoque} em estoque
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
