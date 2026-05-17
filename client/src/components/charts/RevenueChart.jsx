import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { CHART_COLORS, tooltipStyle, axisStyle, gridStyle } from './chartTheme'

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={tooltipStyle.contentStyle}>
      <p style={tooltipStyle.labelStyle}>{label}</p>
      {payload.map((p, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: p.color, flexShrink: 0 }} />
          <span style={{ color: 'var(--text-2)', fontSize: '11px' }}>{p.name}</span>
          <span style={{ color: 'var(--text-1)', fontWeight: 600, marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            ${Number(p.value).toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function RevenueChart({ data }) {
  const categories = [...new Set(data.map(d => d.category))]
  const hours      = [...new Set(data.map(d => d.hour))].sort().slice(-14)

  const chartData = hours.map(h => {
    const row = { hour: new Date(h).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
    categories.forEach(cat => {
      const match = data.find(d => d.hour === h && d.category === cat)
      row[cat] = match ? Number(match.avg_revenue) : null
    })
    return row
  })

  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={chartData} margin={{ top: 8, right: 4, left: -10, bottom: 0 }}>
        <defs>
          {categories.map((cat, i) => (
            <linearGradient key={cat} id={`rv-grad-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0.3} />
              <stop offset="95%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0}   />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="hour" {...axisStyle} />
        <YAxis {...axisStyle} tickFormatter={v => `$${(v/1000).toFixed(0)}k`} width={48} />
        <Tooltip content={<CustomTooltip />} />
        <Legend wrapperStyle={{ fontSize: '11px', color: 'var(--text-2)', paddingTop: '10px' }} />
        {categories.map((cat, i) => (
          <Area
            key={cat} type="monotone" dataKey={cat} name={cat}
            stroke={CHART_COLORS[i % CHART_COLORS.length]}
            fill={`url(#rv-grad-${i})`}
            strokeWidth={1.5} dot={false}
            activeDot={{ r: 3, strokeWidth: 0 }}
            connectNulls
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  )
}
