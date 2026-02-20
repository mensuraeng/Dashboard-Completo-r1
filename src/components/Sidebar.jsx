import {
  LayoutDashboard,
  ShoppingCart,
  Users,
  BarChart3,
  Package,
  Settings,
  Bell,
  LogOut,
  Zap,
} from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { icon: LayoutDashboard, label: 'Dashboard',  active: true  },
  { icon: ShoppingCart,    label: 'Pedidos',    active: false },
  { icon: Users,           label: 'Clientes',   active: false },
  { icon: Package,         label: 'Produtos',   active: false },
  { icon: BarChart3,       label: 'Relatórios', active: false },
  { icon: Bell,            label: 'Alertas',    active: false, badge: 4 },
  { icon: Settings,        label: 'Configurações', active: false },
]

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-60 flex-shrink-0 flex-col border-r border-gray-800 bg-gray-900">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-gray-800">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
          <Zap className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-bold text-white">DataPulse</p>
          <p className="text-xs text-gray-500">Analytics</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-gray-600">Menu</p>
        <ul className="space-y-1">
          {nav.map(({ icon: Icon, label, active, badge }) => (
            <li key={label}>
              <button className={clsx(
                'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition',
                active
                  ? 'bg-blue-600/20 text-blue-400'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
              )}>
                <Icon className={clsx('h-4 w-4 flex-shrink-0', active ? 'text-blue-400' : 'text-gray-500 group-hover:text-gray-300')} />
                <span className="flex-1 text-left">{label}</span>
                {badge && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs font-bold text-white">
                    {badge}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User */}
      <div className="border-t border-gray-800 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-bold text-white">
            JP
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-xs font-semibold text-gray-200">João Pedro</p>
            <p className="truncate text-xs text-gray-500">Admin</p>
          </div>
          <button className="text-gray-600 transition hover:text-gray-400">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
