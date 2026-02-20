import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts'
import { weeklyVisitors } from '../data/mockData'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-gray-700 bg-gray-900 p-3 shadow-xl">
      <p className="mb-2 text-xs font-semibold text-gray-300">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-400">{p.name}:</span>
          <span className="font-semibold text-white">{p.value.toLocaleString('pt-BR')}</span>
        </div>
      ))}
    </div>
  )
}

export default function WeeklyVisitorsChart() {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-900 p-5">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-white">Visitantes Semanais</h3>
        <p className="text-xs text-gray-400">Novos vs. recorrentes — semana atual</p>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={weeklyVisitors} barGap={4} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
          <XAxis dataKey="dia" tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#6b7280', fontSize: 11 }} axisLine={false} tickLine={false} width={40} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#ffffff0a' }} />
          <Legend wrapperStyle={{ fontSize: '12px', color: '#9ca3af', paddingTop: '10px' }} />
          <Bar dataKey="novos"       name="Novos"       fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="recorrentes" name="Recorrentes" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
