import { useCallback, useState } from 'react'
import { DollarSign, TrendingUp, Eye, Users, Zap } from 'lucide-react'
import Topbar       from '../components/layout/Topbar'
import KpiCard      from '../components/ui/KpiCard'
import Card         from '../components/ui/Card'
import RevenueChart from '../components/charts/RevenueChart'
import SocialChart  from '../components/charts/SocialChart'
import TrafficChart from '../components/charts/TrafficChart'
import BehaviorChart from '../components/charts/BehaviorChart'
import { useApi }   from '../hooks/useApi'
import { getSummary, getProductTrend, getSocial, getTraffic } from '../api/client'

// ── helpers ──────────────────────────────────────────────────
const fmt = (n, prefix = '', suffix = '') => {
  if (n == null || n === '') return '—'
  const num = Number(n)
  if (isNaN(num)) return '—'
  if (num >= 1_000_000) return `${prefix}${(num / 1_000_000).toFixed(1)}M${suffix}`
  if (num >= 1_000)     return `${prefix}${(num / 1_000).toFixed(1)}K${suffix}`
  return `${prefix}${num.toLocaleString()}${suffix}`
}

export default function Dashboard() {
  const [tick, setTick] = useState(0)
  const refresh = useCallback(() => setTick(t => t + 1), [])

  const sum     = useApi(getSummary,       [tick])
  const trend   = useApi(getProductTrend,  [tick])
  const social  = useApi(getSocial,        [tick])
  const traffic = useApi(getTraffic,       [tick])

  const loading = sum.loading
  const s = sum.data || {}

  const lastSync = sum.data
    ? new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    : '—'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        title="Marketing Overview"
        subtitle={`Last sync ${lastSync} · ETL runs every 6h`}
        onRefresh={refresh}
        loading={loading}
      />

      <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '18px' }}>

        {/* KPI row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
          <KpiCard
            label="Est. Revenue"
            value={fmt(s.products?.total_revenue, '$')}
            sub={`${s.products?.total_products || '—'} products tracked`}
            trend={8.4}
            icon={DollarSign}
            color="var(--accent)"
            loading={loading}
          />
          <KpiCard
            label="Avg Engagement"
            value={s.social?.avg_engagement ? `${s.social.avg_engagement}%` : '—'}
            sub={`${s.social?.platforms || '—'} platforms`}
            trend={-2.1}
            icon={TrendingUp}
            color="var(--green)"
            loading={loading}
          />
          <KpiCard
            label="Sessions (24h)"
            value={fmt(s.traffic?.total_sessions)}
            sub={fmt(s.traffic?.total_pageviews, '', ' pageviews')}
            trend={12.7}
            icon={Eye}
            color="var(--amber)"
            loading={loading}
          />
          <KpiCard
            label="Avg Rating"
            value={s.products?.avg_rating ? `${s.products.avg_rating} ★` : '—'}
            sub={`${s.products?.categories || '—'} categories`}
            trend={1.2}
            icon={Users}
            color="var(--purple)"
            loading={loading}
          />
        </div>

        {/* Revenue trend */}
        <Card title="Revenue Trend" subtitle="Avg estimated revenue per category over time">
          {trend.loading && (
            <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'var(--text-3)', fontSize: '13px' }}>Loading data...</span>
            </div>
          )}
          {!trend.loading && trend.data?.data?.length > 0 && (
            <RevenueChart data={trend.data.data} />
          )}
          {!trend.loading && !trend.data?.data?.length && (
            <div style={{ height: '260px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: 'var(--text-3)', fontSize: '13px' }}>No trend data yet. Run the pipeline first.</span>
            </div>
          )}
        </Card>

        {/* Bottom 3 charts */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '14px' }}>
          <Card title="Social Engagement" subtitle="Avg rate per platform">
            {social.loading
              ? <div className="skeleton" style={{ height: '240px' }} />
              : <SocialChart data={social.data?.data || []} />
            }
          </Card>

          <Card title="Traffic Sources" subtitle="Sessions by channel (24h)">
            {traffic.loading
              ? <div className="skeleton" style={{ height: '260px' }} />
              : <TrafficChart data={traffic.data?.data || []} />
            }
          </Card>

          <Card title="Conversion Funnel" subtitle="Customer behavior (24h)">
            {sum.loading
              ? <div className="skeleton" style={{ height: '260px' }} />
              : <BehaviorChart data={s.behavior || []} />
            }
          </Card>
        </div>

        {/* Pipeline status strip */}
        {s.pipeline_logs?.length > 0 && (
          <div style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '10px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            fontSize: '12px',
          }}>
            <Zap size={13} color={s.pipeline_logs[0]?.status === 'success' ? 'var(--green)' : 'var(--red)'} />
            <span style={{ color: 'var(--text-3)' }}>Last pipeline run:</span>
            <span style={{ color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>
              {new Date(s.pipeline_logs[0]?.ran_at).toLocaleString()}
            </span>
            <span style={{ color: 'var(--text-3)', marginLeft: '4px' }}>
              · {s.pipeline_logs[0]?.duration_ms}ms
            </span>
            <span style={{
              marginLeft: 'auto',
              color: s.pipeline_logs[0]?.status === 'success' ? 'var(--green)' : 'var(--red)',
              fontWeight: 500,
            }}>
              {s.pipeline_logs[0]?.status}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
