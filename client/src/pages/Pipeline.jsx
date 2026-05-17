import { useState } from 'react'
import Topbar  from '../components/layout/Topbar'
import Card    from '../components/ui/Card'
import Badge   from '../components/ui/Badge'
import { useApi } from '../hooks/useApi'
import { getPipelineLogs, triggerPipeline } from '../api/client'
import { Play, CheckCircle, XCircle, Clock, Database, Zap } from 'lucide-react'

const SOURCES = [
  { key: 'products', label: 'Products',          api: 'DummyJSON /products', color: 'var(--accent)'  },
  { key: 'social',   label: 'Social Media',      api: 'DummyJSON /posts',    color: '#e1306c'        },
  { key: 'traffic',  label: 'Web Traffic',       api: 'Simulated',           color: 'var(--amber)'   },
  { key: 'ads',      label: 'Competitor Ads',    api: 'Simulated',           color: 'var(--red)'     },
  { key: 'behavior', label: 'Customer Behavior', api: 'DummyJSON /carts',    color: 'var(--green)'   },
]

export default function Pipeline() {
  const [tick,       setTick]       = useState(0)
  const [triggering, setTriggering] = useState(false)
  const [trigMsg,    setTrigMsg]    = useState(null)

  const { data, loading } = useApi(getPipelineLogs, [tick])
  const logs = data?.data || []

  const handleTrigger = async () => {
    setTriggering(true)
    setTrigMsg(null)
    try {
      const res = await triggerPipeline()
      setTrigMsg({ type: 'success', text: 'Pipeline triggered! Refresh logs in a few seconds.' })
      setTimeout(() => setTick(t => t + 1), 4000)
    } catch (e) {
      setTrigMsg({ type: 'error', text: e.message })
    } finally {
      setTriggering(false)
    }
  }

  const lastLog = logs[0]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        title="ETL Pipeline"
        subtitle="Monitor data collection runs and trigger manual ETL"
        onRefresh={() => setTick(t => t + 1)}
        loading={loading}
      />

      <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>

        {/* Status + trigger */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <Card title="Pipeline Status">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {lastLog?.status === 'success'
                  ? <CheckCircle size={20} color="var(--green)" />
                  : lastLog?.status === 'error'
                  ? <XCircle    size={20} color="var(--red)"   />
                  : <Clock      size={20} color="var(--text-3)" />
                }
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-1)' }}>
                    {lastLog?.status === 'success' ? 'Last run successful'
                     : lastLog?.status === 'error' ? 'Last run failed'
                     : 'No runs yet'}
                  </div>
                  {lastLog && (
                    <div style={{ fontSize: '11px', color: 'var(--text-3)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                      {new Date(lastLog.ran_at).toLocaleString()} · {lastLog.duration_ms}ms
                    </div>
                  )}
                </div>
              </div>

              <div style={{
                padding: '10px 12px',
                background: 'var(--bg-elevated)',
                borderRadius: '8px', border: '1px solid var(--border)',
                fontSize: '12px', color: 'var(--text-2)',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-3)' }}>Schedule</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>Every 6 hours</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                  <span style={{ color: 'var(--text-3)' }}>Scheduler</span>
                  <Badge label="node-cron" variant="blue" />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-3)' }}>Data sources</span>
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{SOURCES.length} sources</span>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Manual Trigger">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-2)', lineHeight: 1.6 }}>
                Manually run the full ETL pipeline. This will extract data from all sources,
                transform, and load into PostgreSQL.
              </p>
              {trigMsg && (
                <div style={{
                  padding: '10px 12px', borderRadius: '8px',
                  background: trigMsg.type === 'success' ? 'var(--green-dim)' : 'var(--red-dim)',
                  border: `1px solid ${trigMsg.type === 'success' ? '#1a4a2a' : '#4a1a1a'}`,
                  fontSize: '12px',
                  color:  trigMsg.type === 'success' ? 'var(--green)' : 'var(--red)',
                }}>
                  {trigMsg.text}
                </div>
              )}
              <button
                onClick={handleTrigger}
                disabled={triggering}
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  padding: '10px 20px',
                  background: triggering ? 'var(--bg-elevated)' : 'var(--accent)',
                  border: 'none', borderRadius: '8px',
                  color: triggering ? 'var(--text-3)' : '#fff',
                  fontSize: '13px', fontWeight: 600,
                  cursor: triggering ? 'not-allowed' : 'pointer',
                  fontFamily: 'var(--font-sans)',
                  transition: 'all 0.15s',
                }}
              >
                {triggering
                  ? <><Zap size={14} className="animate-spin" /> Running...</>
                  : <><Play size={14} /> Run Pipeline Now</>
                }
              </button>
            </div>
          </Card>
        </div>

        {/* Data sources */}
        <Card title="Data Sources" subtitle="All ETL pipeline sources">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' }}>
            {SOURCES.map(s => (
              <div key={s.key} style={{
                padding: '14px', borderRadius: '8px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
              }}>
                <div style={{
                  width: '8px', height: '8px', borderRadius: '50%',
                  background: s.color, marginBottom: '10px',
                }} />
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-1)', marginBottom: '4px' }}>
                  {s.label}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>
                  {s.api}
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Logs */}
        <Card title="Run History" subtitle="Last 20 pipeline executions">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {loading && Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ height: '44px', borderRadius: '8px' }} />
            ))}
            {!loading && logs.length === 0 && (
              <div style={{
                padding: '32px', textAlign: 'center',
                color: 'var(--text-3)', fontSize: '13px',
              }}>
                No pipeline runs yet. Click "Run Pipeline Now" above to start.
              </div>
            )}
            {!loading && logs.map((log, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: '12px',
                padding: '10px 14px', borderRadius: '8px',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border)',
              }}>
                {log.status === 'success'
                  ? <CheckCircle size={14} color="var(--green)" />
                  : <XCircle    size={14} color="var(--red)"   />
                }
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-2)' }}>
                  {new Date(log.ran_at).toLocaleString()}
                </span>
                <Badge
                  label={log.status}
                  variant={log.status === 'success' ? 'green' : 'red'}
                />
                <span style={{ fontSize: '12px', color: 'var(--text-3)', marginLeft: 'auto' }}>
                  {log.message}
                </span>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-4)' }}>
                  {log.duration_ms}ms
                </span>
              </div>
            ))}
          </div>
        </Card>

      </div>
    </div>
  )
}
