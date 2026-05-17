export default function KpiCard({ label, value, sub, trend, icon: Icon, color = 'var(--accent)', loading }) {
  const isUp = trend > 0

  if (loading) return (
    <div style={{
      background: 'var(--bg-card)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)', padding: '20px',
    }}>
      <div className="skeleton" style={{ height: '12px', width: '60%', marginBottom: '16px' }} />
      <div className="skeleton" style={{ height: '32px', width: '80%', marginBottom: '8px' }} />
      <div className="skeleton" style={{ height: '11px', width: '50%' }} />
    </div>
  )

  return (
    <div className="animate-in" style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      gap: '10px',
      position: 'relative',
      overflow: 'hidden',
      transition: 'border-color 0.15s',
    }}
      onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-soft)'}
      onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
    >
      {/* glow */}
      <div style={{
        position: 'absolute', top: '-30px', right: '-30px',
        width: '100px', height: '100px',
        background: color, borderRadius: '50%',
        opacity: 0.05, filter: 'blur(24px)', pointerEvents: 'none',
      }} />

      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{
          fontSize: '11px', fontWeight: 500,
          color: 'var(--text-3)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}>
          {label}
        </span>
        {Icon && (
          <div style={{
            width: '30px', height: '30px', borderRadius: '8px',
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Icon size={14} color={color} strokeWidth={2} />
          </div>
        )}
      </div>

      {/* value */}
      <div style={{
        fontSize: '26px', fontWeight: 600,
        color: 'var(--text-1)',
        letterSpacing: '-0.04em',
        lineHeight: 1,
        fontVariantNumeric: 'tabular-nums',
      }}>
        {value ?? '—'}
      </div>

      {/* footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2px' }}>
        {sub && <span style={{ fontSize: '11px', color: 'var(--text-3)' }}>{sub}</span>}
        {trend !== undefined && (
          <span style={{
            fontSize: '11px', fontWeight: 500,
            color: isUp ? 'var(--green)' : 'var(--red)',
            display: 'flex', alignItems: 'center', gap: '3px',
          }}>
            {isUp ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
    </div>
  )
}
