import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { PLATFORM_COLORS, tooltipStyle, axisStyle, gridStyle } from './chartTheme'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={tooltipStyle.contentStyle}>
      <p style={{ ...tooltipStyle.labelStyle, textTransform: 'capitalize' }}>{d.platform}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '6px' }}>
        {[
          ['Engagement', `${d.avg_engagement_rate}%`],
          ['Likes',      Number(d.total_likes).toLocaleString()],
          ['Reach',      Number(d.total_reach).toLocaleString()],
          ['Posts',      d.post_count],
        ].map(([k, v]) => (
          <div key={k} style={{ display: 'flex', justifyContent: 'space-between', gap: '20px' }}>
            <span style={{ color: 'var(--text-2)', fontSize: '11px' }}>{k}</span>
            <span style={{ color: 'var(--text-1)', fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600 }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function SocialChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 8, right: 4, left: -10, bottom: 0 }} barSize={36}>
        <CartesianGrid {...gridStyle} />
        <XAxis dataKey="platform" {...axisStyle}
          tickFormatter={v => v.charAt(0).toUpperCase() + v.slice(1)} />
        <YAxis {...axisStyle} tickFormatter={v => `${v}%`} width={40} />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--bg-elevated)' }} />
        <Bar dataKey="avg_engagement_rate" name="Engagement %" radius={[6, 6, 0, 0]}>
          {data.map((entry, i) => (
            <Cell key={i} fill={PLATFORM_COLORS[entry.platform] || '#4f80ff'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
