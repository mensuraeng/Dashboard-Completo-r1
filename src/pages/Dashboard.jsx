import {
  DollarSign,
  ShoppingBag,
  Users,
  Percent,
  Star,
  TrendingUp,
} from 'lucide-react'
import KpiCard        from '../components/KpiCard'
import RevenueChart   from '../components/RevenueChart'
import SalesChannelChart from '../components/SalesChannelChart'
import WeeklyVisitorsChart from '../components/WeeklyVisitorsChart'
import RegionChart    from '../components/RegionChart'
import OrdersTable    from '../components/OrdersTable'
import TopProductsTable from '../components/TopProductsTable'
import AlertsPanel    from '../components/AlertsPanel'
import { kpis }       from '../data/mockData'

const kpiConfig = [
  {
    key:    'receitaTotal',
    titulo: 'Receita Total',
    tipo:   'currency',
    icon:   DollarSign,
    cor:    'blue',
  },
  {
    key:    'pedidos',
    titulo: 'Pedidos',
    tipo:   'number',
    icon:   ShoppingBag,
    cor:    'purple',
  },
  {
    key:    'ticketMedio',
    titulo: 'Ticket Médio',
    tipo:   'currency',
    icon:   TrendingUp,
    cor:    'green',
  },
  {
    key:    'clientes',
    titulo: 'Clientes Ativos',
    tipo:   'number',
    icon:   Users,
    cor:    'orange',
  },
  {
    key:    'taxaConversao',
    titulo: 'Taxa de Conversão',
    tipo:   'percent',
    icon:   Percent,
    cor:    'teal',
  },
  {
    key:    'nps',
    titulo: 'NPS Score',
    tipo:   'nps',
    icon:   Star,
    cor:    'pink',
  },
]

export default function Dashboard() {
  return (
    <main className="flex-1 overflow-y-auto bg-gray-950 p-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
        {kpiConfig.map(({ key, titulo, tipo, icon, cor }) => {
          const kpi = kpis[key]
          return (
            <KpiCard
              key={key}
              titulo={titulo}
              valor={kpi.valor}
              variacao={kpi.variacao}
              periodo={kpi.periodo}
              tipo={tipo}
              icon={icon}
              cor={cor}
            />
          )
        })}
      </div>

      {/* Main charts row */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div>
          <SalesChannelChart />
        </div>
      </div>

      {/* Second charts row */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <WeeklyVisitorsChart />
        <RegionChart />
      </div>

      {/* Tables row */}
      <div className="mt-5 grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="xl:col-span-2">
          <OrdersTable />
        </div>
        <div>
          <TopProductsTable />
        </div>
      </div>

      {/* Alerts */}
      <div className="mt-5">
        <AlertsPanel />
      </div>
    </main>
  )
}
