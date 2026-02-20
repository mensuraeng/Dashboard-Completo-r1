import { recentOrders } from '../data/mockData'
import clsx from 'clsx'

const statusConfig = {
  'Entregue':     { dot: 'bg-green-400',  badge: 'bg-green-400/10 text-green-400 ring-green-400/20' },
  'Em trânsito':  { dot: 'bg-blue-400',   badge: 'bg-blue-400/10  text-blue-400  ring-blue-400/20'  },
  'Processando':  { dot: 'bg-yellow-400', badge: 'bg-yellow-400/10 text-yellow-400 ring-yellow-400/20' },
  'Cancelado':    { dot: 'bg-red-400',    badge: 'bg-red-400/10   text-red-400   ring-red-400/20'   },
}

const avatarColors = [
  'bg-blue-600', 'bg-purple-600', 'bg-green-600',
  'bg-orange-600', 'bg-pink-600', 'bg-teal-600', 'bg-indigo-600',
]

export default function OrdersTable() {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Pedidos Recentes</h3>
          <p className="text-xs text-gray-400">Últimas 7 transações</p>
        </div>
        <button className="rounded-lg border border-gray-700 px-3 py-1.5 text-xs text-gray-400 transition hover:border-gray-600 hover:text-gray-300">
          Ver todos
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-800">
              {['Pedido', 'Cliente', 'Valor', 'Status', 'Data'].map((h) => (
                <th key={h} className="pb-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800/60">
            {recentOrders.map((order, i) => {
              const sc = statusConfig[order.status] || statusConfig['Processando']
              return (
                <tr key={order.id} className="group transition hover:bg-gray-800/40">
                  <td className="py-3 font-mono text-xs text-blue-400">{order.id}</td>
                  <td className="py-3">
                    <div className="flex items-center gap-2.5">
                      <span className={clsx(
                        'flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white',
                        avatarColors[i % avatarColors.length]
                      )}>
                        {order.avatar}
                      </span>
                      <span className="text-xs text-gray-200">{order.cliente}</span>
                    </div>
                  </td>
                  <td className="py-3 text-xs font-semibold text-white">
                    R$ {order.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </td>
                  <td className="py-3">
                    <span className={clsx(
                      'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset',
                      sc.badge
                    )}>
                      <span className={clsx('h-1.5 w-1.5 rounded-full', sc.dot)} />
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 text-xs text-gray-400">{order.data}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
