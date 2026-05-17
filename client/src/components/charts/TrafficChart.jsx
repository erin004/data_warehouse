import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { CHART_COLORS } from './chartTheme'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--border)',
      borderRadius: '10px', padding: '10px 14px', fontSize: '12px',
    }}>
      <p style={{ color: 'var(--text-1)', fontWeight: 600, textTransform: 'capitalize', marginBottom: '6px' }}>
        {d.source}
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
        {[
          ['Sessions',   Number(d.sessions).toLocaleString()],
          ['Page Views', Number(d.page_views).toLocaleString()],
          ['Bounce',     `${d.bounce_rate}%`],
          ['Avg. Time',  `${Math.floor(d.avg_duration / 60)}m ${d.avg_duration % 60}s`],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px' }}>
            <span style={{ color: 'var(--text-2)', fontSize: '11px' }}>{k}</span>
            <span style={{ color: 'var(--text-1)', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

const renderLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.07) return null
  const RADIAN = Math.PI / 180
  const r = innerRadius + (outerRadius - innerRadius) * 0.5
  const x = cx + r * Math.cos(-midAngle * RADIAN)
  const y = cy + r * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      style={{ fontSize: '11px', fontWeight: 600 }}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  )
}

export default function TrafficChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          dataKey="sessions"
          nameKey="source"
          cx="50%" cy="48%"
          innerRadius={60}
          outerRadius={96}
          paddingAngle={2}
          strokeWidth={0}
          labelLine={false}
          label={renderLabel}
        >
          {data.map((_, i) => (
            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ fontSize: '11px', color: 'var(--text-2)', paddingTop: '8px' }}
          formatter={v => v ? v.charAt(0).toUpperCase() + v.slice(1) : ''}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}
