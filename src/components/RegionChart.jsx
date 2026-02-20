import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts'
import { salesByRegion } from '../data/mockData'

const COLORS = ['#3b82f6', '#6366f1', '#8b5cf6', '#a855f7', '#d946ef']

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-3 shadow-xl">
      <p className="text-xs font-semibold text-white">{d.payload.regiao}</p>
      <p className="text-xs text-gray-400">
        R$ {d.value.toLocaleString('pt-BR')} &mdash; {d.payload.pct}% do total
      </p>
    </div>
  )
}

export default function RegionChart() {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Vendas por Região</h3>
        <p className="text-xs text-gray-400">Receita — fev/26</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart
          data={salesByRegion}
          layout="vertical"
          margin={{ top: 0, right: 8, left: 0, bottom: 0 }}
        >
          <XAxis
            type="number"
            tick={{ fill: '#6b7280', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `R$ ${(v / 1000).toFixed(0)}k`}
          />
          <YAxis
            type="category"
            dataKey="regiao"
            tick={{ fill: '#9ca3af', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            width={90}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff0a' }} />
          <Bar dataKey="valor" name="Receita" radius={[0, 4, 4, 0]} barSize={18}>
            {salesByRegion.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
