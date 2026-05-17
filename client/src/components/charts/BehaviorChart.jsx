import { ResponsiveContainer, FunnelChart, Funnel, LabelList, Tooltip } from 'recharts'
import { CHART_COLORS } from './chartTheme'

const FUNNEL_COLORS = ['#4f80ff', '#f5a623', '#22c55e']

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--border)',
      borderRadius: '10px', padding: '10px 14px', fontSize: '12px',
    }}>
      <p style={{ color: 'var(--text-1)', fontWeight: 600, textTransform: 'capitalize' }}>{d.action}</p>
      <p style={{ color: 'var(--text-2)', marginTop: '4px' }}>
        Count: <span style={{ color: 'var(--text-1)', fontFamily: 'var(--font-mono)' }}>
          {Number(d.value).toLocaleString()}
        </span>
      </p>
      {d.cvr !== undefined && (
        <p style={{ color: 'var(--text-2)', marginTop: '2px' }}>
          CVR: <span style={{ color: 'var(--green)', fontFamily: 'var(--font-mono)' }}>{d.cvr}%</span>
        </p>
      )}
    </div>
  )
}

export default function BehaviorChart({ data }) {
  // data: [{action, count}, ...]  ordered: view → cart → purchase
  const ordered = ['view', 'cart', 'purchase']
  const sorted  = ordered
    .map(a => data.find(d => d.action === a))
    .filter(Boolean)

  const top = Number(sorted[0]?.count) || 1
  const chartData = sorted.map((d, i) => ({
    action: d.action.charAt(0).toUpperCase() + d.action.slice(1),
    value:  Number(d.count),
    fill:   FUNNEL_COLORS[i],
    cvr:    i === 0 ? 100 : parseFloat(((Number(d.count) / top) * 100).toFixed(1)),
  }))

  return (
    <div style={{ width: '100%' }}>
      <ResponsiveContainer width="100%" height={200}>
        <FunnelChart>
          <Tooltip content={<CustomTooltip />} />
          <Funnel dataKey="value" data={chartData} isAnimationActive lastShapeType="rectangle">
            <LabelList
              position="center"
              fill="white"
              stroke="none"
              dataKey="action"
              style={{ fontSize: '12px', fontWeight: 600 }}
            />
          </Funnel>
        </FunnelChart>
      </ResponsiveContainer>

      {/* CVR row */}
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '8px' }}>
        {chartData.map((d, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '16px', fontWeight: 600, color: d.fill, fontFamily: 'var(--font-mono)' }}>
              {Number(d.value).toLocaleString()}
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-3)', marginTop: '2px' }}>
              {d.action}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
