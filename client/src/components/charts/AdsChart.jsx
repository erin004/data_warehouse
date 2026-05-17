import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { CHART_COLORS, axisStyle, gridStyle } from './chartTheme'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--border)',
      borderRadius: '10px', padding: '10px 14px', fontSize: '12px',
    }}>
      <p style={{ color: 'var(--text-1)', fontWeight: 600, marginBottom: '6px' }}>{d.competitor}</p>
      {[
        ['Est. Spend',   `$${Number(d.total_spend).toLocaleString()}`],
        ['Impressions',  Number(d.total_impressions).toLocaleString()],
        ['Ads Count',    d.ad_count],
        ['CPM',          `$${d.cpm}`],
      ].map(([k, v]) => (
        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', marginTop: '3px' }}>
          <span style={{ color: 'var(--text-2)', fontSize: '11px' }}>{k}</span>
          <span style={{ color: 'var(--text-1)', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>{v}</span>
        </div>
      ))}
    </div>
  )
}

export default function AdsChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 16, left: 0, bottom: 4 }}
        barSize={20}
      >
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" horizontal={false} />
        <XAxis
          type="number"
          {...axisStyle}
          tickFormatter={v => `$${(v / 1000).toFixed(0)}k`}
        />
        <YAxis
          type="category"
          dataKey="competitor"
          {...axisStyle}
          width={80}
          tick={{ fill: 'var(--text-2)', fontSize: 11 }}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-elevated)' }} />
        <Bar dataKey="total_spend" name="Est. Spend" radius={[0, 6, 6, 0]}>
          {data.map((_, i) => (
            <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
