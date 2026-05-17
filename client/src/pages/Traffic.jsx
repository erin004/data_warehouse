import { useState } from 'react'
import Topbar      from '../components/layout/Topbar'
import Card        from '../components/ui/Card'
import KpiCard     from '../components/ui/KpiCard'
import TrafficChart from '../components/charts/TrafficChart'
import Badge       from '../components/ui/Badge'
import { useApi }  from '../hooks/useApi'
import { getTraffic } from '../api/client'
import { Globe, MousePointer, Activity, Clock } from 'lucide-react'

const fmt = (n) => n != null ? Number(n).toLocaleString() : '—'
const fmtTime = (s) => {
  if (!s) return '—'
  const m = Math.floor(s / 60)
  const sec = s % 60
  return m > 0 ? `${m}m ${sec}s` : `${sec}s`
}

export default function Traffic() {
  const [tick, setTick] = useState(0)
  const { data, loading } = useApi(getTraffic, [tick])
  const sources = data?.data || []

  const totalSessions  = sources.reduce((s, r) => s + Number(r.sessions),  0)
  const totalPageviews = sources.reduce((s, r) => s + Number(r.page_views), 0)
  const avgBounce      = sources.length
    ? (sources.reduce((s, r) => s + Number(r.bounce_rate), 0) / sources.length).toFixed(1)
    : 0
  const avgDuration    = sources.length
    ? Math.round(sources.reduce((s, r) => s + Number(r.avg_duration), 0) / sources.length)
    : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        title="Web Traffic"
        subtitle="Session and pageview data by traffic source (24h)"
        onRefresh={() => setTick(t => t + 1)}
        loading={loading}
      />

      <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
          <KpiCard label="Total Sessions"  value={fmt(totalSessions)}  icon={Globe}          color="var(--accent)"  loading={loading} />
          <KpiCard label="Total Pageviews" value={fmt(totalPageviews)} icon={MousePointer}   color="var(--amber)"   loading={loading} />
          <KpiCard label="Avg Bounce Rate" value={`${avgBounce}%`}     icon={Activity}       color="var(--red)"     loading={loading} />
          <KpiCard label="Avg Session Dur" value={fmtTime(avgDuration)} icon={Clock}         color="var(--green)"   loading={loading} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <Card title="Traffic by Source" subtitle="Sessions distribution">
            {loading
              ? <div className="skeleton" style={{ height: '260px' }} />
              : <TrafficChart data={sources} />
            }
          </Card>

          <Card title="Source Details">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {loading && Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: '60px', borderRadius: '8px' }} />
              ))}
              {!loading && sources.map((s, i) => {
                const pct = totalSessions ? ((s.sessions / totalSessions) * 100).toFixed(1) : 0
                return (
                  <div key={i} style={{
                    padding: '12px', borderRadius: '8px',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-1)', textTransform: 'capitalize' }}>
                        {s.source}
                      </span>
                      <Badge label={`${pct}%`} variant="blue" />
                    </div>
                    {/* progress bar */}
                    <div style={{ background: 'var(--border)', borderRadius: '3px', height: '4px', marginBottom: '8px' }}>
                      <div style={{
                        width: `${pct}%`, height: '100%',
                        background: 'var(--accent)', borderRadius: '3px',
                        transition: 'width 0.5s ease',
                      }} />
                    </div>
                    <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: 'var(--text-3)' }}>
                      <span>Sessions: <span style={{ color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{fmt(s.sessions)}</span></span>
                      <span>Bounce: <span style={{ color: Number(s.bounce_rate) > 55 ? 'var(--red)' : 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{s.bounce_rate}%</span></span>
                      <span>Avg time: <span style={{ color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{fmtTime(s.avg_duration)}</span></span>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
