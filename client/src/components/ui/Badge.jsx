const VARIANTS = {
  blue:   { bg: 'var(--accent-dim)',  color: 'var(--accent-text)', border: '#1e3670' },
  green:  { bg: 'var(--green-dim)',   color: 'var(--green)',       border: '#1a4a2a' },
  red:    { bg: 'var(--red-dim)',     color: 'var(--red)',         border: '#4a1a1a' },
  amber:  { bg: 'var(--amber-dim)',   color: 'var(--amber)',       border: '#4a3310' },
  purple: { bg: 'var(--purple-dim)',  color: 'var(--purple)',      border: '#2e225a' },
  teal:   { bg: 'var(--teal-dim)',    color: 'var(--teal)',        border: '#0d3530' },
  gray:   { bg: 'var(--bg-elevated)', color: 'var(--text-2)',     border: 'var(--border)' },
}

export default function Badge({ label, variant = 'gray', dot }) {
  const c = VARIANTS[variant] || VARIANTS.gray
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '5px',
      fontSize: '11px', fontWeight: 500,
      padding: '2px 7px', borderRadius: '5px',
      background: c.bg, color: c.color,
      border: `1px solid ${c.border}`,
      fontFamily: 'var(--font-mono)',
      whiteSpace: 'nowrap',
    }}>
      {dot && <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: c.color, flexShrink: 0 }} />}
      {label}
    </span>
  )
}
