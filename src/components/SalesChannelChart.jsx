import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts'
import { salesByChannel } from '../data/mockData'

const COLORS = ['#3b82f6', '#8b5cf6', '#22c55e', '#f97316', '#6b7280']

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0]
  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-3 shadow-xl">
      <p className="text-xs font-semibold text-white">{d.name}</p>
      <p className="text-xs text-gray-400">
        R$ {d.value.toLocaleString('pt-BR')} &mdash; {d.payload.pct}%
      </p>
    </div>
  )
}

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, pct }) => {
  if (pct < 5) return null
  const RADIAN = Math.PI / 180
  const r = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600}>
      {pct}%
    </text>
  )
}

export default function SalesChannelChart() {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Vendas por Canal</h3>
        <p className="text-xs text-gray-400">Distribuição de receita — fev/26</p>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <Pie
            data={salesByChannel}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            dataKey="valor"
            nameKey="canal"
            paddingAngle={3}
            labelLine={false}
            label={renderCustomLabel}
          >
            {salesByChannel.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} stroke="transparent" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '11px', color: '#9ca3af', paddingTop: '8px' }}
            formatter={(v) => v}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
