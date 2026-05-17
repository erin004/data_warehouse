import { useState } from 'react'
import Topbar   from '../components/layout/Topbar'
import Card     from '../components/ui/Card'
import KpiCard  from '../components/ui/KpiCard'
import AdsChart from '../components/charts/AdsChart'
import Badge    from '../components/ui/Badge'
import { useApi } from '../hooks/useApi'
import { getAds, getAdsByPlatform } from '../api/client'
import { DollarSign, TrendingUp, Layers, BarChart2 } from 'lucide-react'

const fmt = (n, prefix = '') => n != null ? `${prefix}${Number(n).toLocaleString()}` : '—'

export default function Ads() {
  const [tick, setTick] = useState(0)
  const byComp     = useApi(getAds,           [tick])
  const byPlatform = useApi(getAdsByPlatform, [tick])

  const competitors = byComp.data?.data     || []
  const platforms   = byPlatform.data?.data || []

  const totalSpend  = competitors.reduce((s, c) => s + Number(c.total_spend), 0)
  const totalImps   = competitors.reduce((s, c) => s + Number(c.total_impressions), 0)
  const avgCPM      = competitors.length
    ? (competitors.reduce((s, c) => s + Number(c.cpm), 0) / competitors.length).toFixed(2)
    : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        title="Competitor Ads"
        subtitle="Estimated competitor ad spend and impressions (24h)"
        onRefresh={() => setTick(t => t + 1)}
        loading={byComp.loading}
      />

      <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
          <KpiCard label="Total Competitor Spend" value={fmt(totalSpend, '$')}        icon={DollarSign}  color="var(--red)"    loading={byComp.loading} />
          <KpiCard label="Total Impressions"       value={fmt(totalImps)}              icon={TrendingUp}  color="var(--amber)"  loading={byComp.loading} />
          <KpiCard label="Competitors Tracked"     value={competitors.length || '—'}   icon={Layers}      color="var(--purple)" loading={byComp.loading} />
          <KpiCard label="Avg CPM"                 value={`$${avgCPM}`}                icon={BarChart2}   color="var(--teal)"   loading={byComp.loading} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <Card title="Spend by Competitor" subtitle="Estimated USD">
            {byComp.loading
              ? <div className="skeleton" style={{ height: '240px' }} />
              : <AdsChart data={competitors} />
            }
          </Card>

          <Card title="Spend by Platform">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {byPlatform.loading && Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: '52px', borderRadius: '8px' }} />
              ))}
              {!byPlatform.loading && platforms.map((p, i) => {
                const max = platforms[0]?.total_spend || 1
                const pct = ((p.total_spend / max) * 100).toFixed(0)
                return (
                  <div key={i} style={{
                    padding: '12px', borderRadius: '8px',
                    background: 'var(--bg-elevated)',
                    border: '1px solid var(--border)',
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                      <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-1)' }}>{p.platform}</span>
                      <span style={{ fontSize: '13px', color: 'var(--red)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                        ${Number(p.total_spend).toLocaleString()}
                      </span>
                    </div>
                    <div style={{ background: 'var(--border)', borderRadius: '3px', height: '4px', marginBottom: '6px' }}>
                      <div style={{
                        width: `${pct}%`, height: '100%',
                        background: 'var(--red)', borderRadius: '3px',
                      }} />
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-3)' }}>
                      Impressions: <span style={{ color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>
                        {Number(p.total_impressions).toLocaleString()}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </Card>
        </div>

        {/* Competitor table */}
        <Card title="Competitor Detail">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                {['Competitor', 'Total Spend', 'Impressions', 'Ads', 'CPM'].map(h => (
                  <th key={h} style={{
                    padding: '8px 12px',
                    textAlign: h === 'Competitor' ? 'left' : 'right',
                    color: 'var(--text-3)', fontWeight: 500,
                    fontSize: '10px', letterSpacing: '0.06em', textTransform: 'uppercase',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {byComp.loading && Array.from({ length: 4 }).map((_, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <td key={j} style={{ padding: '10px 12px' }}>
                      <div className="skeleton" style={{ height: '13px' }} />
                    </td>
                  ))}
                </tr>
              ))}
              {!byComp.loading && competitors.map((c, i) => (
                <tr key={i}
                  style={{ borderBottom: i < competitors.length - 1 ? '1px solid var(--border)' : 'none' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  <td style={{ padding: '10px 12px', color: 'var(--text-1)', fontWeight: 500 }}>{c.competitor}</td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--red)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                    ${Number(c.total_spend).toLocaleString()}
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>
                    {Number(c.total_impressions).toLocaleString()}
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'right', color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>
                    {c.ad_count}
                  </td>
                  <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                    <Badge label={`$${c.cpm}`} variant="teal" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  )
}
