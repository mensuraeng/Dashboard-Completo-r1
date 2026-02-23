import { Bell, RefreshCw, Download } from 'lucide-react'

export default function Header() {
  const now = new Date('2026-02-23')
  const dateStr = now.toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <header className="flex items-center justify-between border-b border-mia-dark/30 bg-mia-dark/50 px-6 py-4 backdrop-blur-sm">
      <div>
        <h1 className="text-base font-light text-mia-light">Gerenciamento Integrado de Obras</h1>
        <p className="text-xs capitalize text-mia-light/60">{dateStr}</p>
      </div>

      <div className="flex items-center gap-2">
        {/* Export PDF */}
        <button className="flex items-center gap-1.5 rounded-lg border border-mia-gold/20 bg-mia-gold/10 px-3 py-2 text-xs text-mia-gold transition hover:bg-mia-gold/20 hover:border-mia-gold/40">
          <Download className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Exportar</span>
        </button>

        {/* Refresh */}
        <button className="flex items-center gap-1.5 rounded-lg border border-mia-light/20 bg-mia-light/5 px-3 py-2 text-xs text-mia-light/80 transition hover:bg-mia-light/10 hover:border-mia-light/30">
          <RefreshCw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Atualizar</span>
        </button>

        {/* Notifications */}
        <button className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-mia-light/20 bg-mia-light/5 text-mia-light/70 transition hover:bg-mia-light/10 hover:border-mia-light/30">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-mia-red ring-1 ring-mia-dark" />
        </button>
      </div>
    </header>
  )
}
