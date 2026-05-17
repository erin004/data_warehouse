export const CHART_COLORS = [
  '#4f80ff', '#22c55e', '#f5a623', '#a78bfa',
  '#f04f4f', '#2dd4bf', '#fb923c', '#e879f9',
]

export const PLATFORM_COLORS = {
  instagram: '#e1306c',
  twitter:   '#1d9bf0',
  tiktok:    '#69c9d0',
  youtube:   '#ff0000',
  facebook:  '#1877f2',
}

export const tooltipStyle = {
  contentStyle: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: '10px',
    fontSize: '12px',
    color: 'var(--text-1)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
    padding: '10px 14px',
  },
  itemStyle:  { color: 'var(--text-2)' },
  labelStyle: { color: 'var(--text-3)', fontFamily: 'var(--font-mono)', marginBottom: '4px', fontSize: '11px' },
  cursor: { stroke: 'var(--border-soft)', strokeWidth: 1 },
}

export const axisStyle = {
  tick:     { fill: 'var(--text-3)', fontSize: 11 },
  axisLine: false,
  tickLine: false,
}

export const gridStyle = {
  stroke: 'var(--border)',
  strokeDasharray: '3 3',
  vertical: false,
}
