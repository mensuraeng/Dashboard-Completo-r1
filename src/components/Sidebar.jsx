import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  BarChart3,
  AlertTriangle,
  Settings,
  LogOut,
  Building2,
} from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { icon: LayoutDashboard, label: 'Dashboard',      active: true  },
  { icon: ClipboardList,   label: 'Planejamento',   active: false },
  { icon: FileText,        label: 'Documentos',     active: false },
  { icon: BarChart3,       label: 'Relatórios',     active: false },
  { icon: AlertTriangle,   label: 'Riscos',         active: false, badge: 3 },
  { icon: Settings,        label: 'Configurações',  active: false },
]

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-60 flex-shrink-0 flex-col border-r border-mia-dark/30 bg-mia-dark">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-mia-dark/30">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-mia-gold/20">
          <Building2 className="h-4 w-4 text-mia-gold" />
        </div>
        <div>
          <p className="text-sm font-light text-mia-light tracking-wide">MIA</p>
          <p className="text-xs text-mia-light/60">Engenharia</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-mia-light/50">Gerenciamento</p>
        <ul className="space-y-1">
          {nav.map(({ icon: Icon, label, active, badge }) => (
            <li key={label}>
              <button className={clsx(
                'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition',
                active
                  ? 'bg-mia-gold/10 text-mia-gold border border-mia-gold/20'
                  : 'text-mia-light/60 hover:bg-mia-dark/50 hover:text-mia-light'
              )}>
                <Icon className={clsx('h-4 w-4 flex-shrink-0', active ? 'text-mia-gold' : 'text-mia-light/40 group-hover:text-mia-light/60')} />
                <span className="flex-1 text-left">{label}</span>
                {badge && (
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-mia-red text-xs font-bold text-mia-light">
                    {badge}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* User */}
      <div className="border-t border-mia-dark/30 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-mia-gold/20 text-xs font-bold text-mia-gold">
            GC
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-xs font-semibold text-mia-light">Gerente de Contratos</p>
            <p className="truncate text-xs text-mia-light/60">MIA</p>
          </div>
          <button className="text-mia-light/50 transition hover:text-mia-light">
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  )
}
