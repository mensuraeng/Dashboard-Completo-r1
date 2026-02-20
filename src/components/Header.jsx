import { Search, Bell, RefreshCw } from 'lucide-react'

export default function Header() {
  const now = new Date('2026-02-20')
  const dateStr = now.toLocaleDateString('pt-BR', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })

  return (
    <header className="flex items-center justify-between border-b border-gray-800 bg-gray-900/80 px-6 py-4 backdrop-blur-sm">
      <div>
        <h1 className="text-base font-bold text-white">Visão Geral</h1>
        <p className="text-xs capitalize text-gray-500">{dateStr}</p>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Buscar..."
            className="w-52 rounded-lg border border-gray-700 bg-gray-800 py-2 pl-9 pr-3 text-xs text-gray-300 placeholder-gray-600 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition"
          />
        </div>

        {/* Refresh */}
        <button className="flex items-center gap-1.5 rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-xs text-gray-400 transition hover:border-gray-600 hover:text-gray-300">
          <RefreshCw className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Atualizar</span>
        </button>

        {/* Notifications */}
        <button className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-gray-700 bg-gray-800 text-gray-400 transition hover:border-gray-600 hover:text-gray-300">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-blue-500 ring-1 ring-gray-900" />
        </button>
      </div>
    </header>
  )
}
