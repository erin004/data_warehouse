import { useState } from 'react'
import Topbar     from '../components/layout/Topbar'
import Card       from '../components/ui/Card'
import KpiCard    from '../components/ui/KpiCard'
import SocialChart from '../components/charts/SocialChart'
import Badge      from '../components/ui/Badge'
import { useApi } from '../hooks/useApi'
import { getSocial, getSocialRaw } from '../api/client'
import { Share2, Heart, Eye, MessageCircle } from 'lucide-react'
import { PLATFORM_COLORS } from '../components/charts/chartTheme'

const fmt = (n) => n != null ? Number(n).toLocaleString() : '—'

const platformVariant = (p) => ({
  instagram: 'red', twitter: 'blue', tiktok: 'teal',
  youtube: 'red', facebook: 'blue',
})[p] || 'gray'

export default function Social() {
  const [tick, setTick] = useState(0)
  const agg = useApi(getSocial,    [tick])
  const raw = useApi(getSocialRaw, [tick])

  const platforms = agg.data?.data || []
  const posts     = raw.data?.data || []

  const totalLikes  = platforms.reduce((s, p) => s + Number(p.total_likes),  0)
  const totalReach  = platforms.reduce((s, p) => s + Number(p.total_reach),  0)
  const avgEngagement = platforms.length
    ? (platforms.reduce((s, p) => s + Number(p.avg_engagement_rate), 0) / platforms.length).toFixed(2)
    : 0

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        title="Social Media"
        subtitle="Engagement metrics across all platforms (24h)"
        onRefresh={() => setTick(t => t + 1)}
        loading={agg.loading}
      />

      <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>

        {/* KPIs */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px' }}>
          <KpiCard label="Platforms"       value={platforms.length || '—'} icon={Share2}         color="var(--accent)"  loading={agg.loading} />
          <KpiCard label="Avg Engagement"  value={`${avgEngagement}%`}     icon={Share2}         color="var(--green)"   loading={agg.loading} />
          <KpiCard label="Total Likes"     value={fmt(totalLikes)}          icon={Heart}          color="var(--red)"     loading={agg.loading} />
          <KpiCard label="Total Reach"     value={fmt(totalReach)}          icon={Eye}            color="var(--purple)"  loading={agg.loading} />
        </div>

        {/* Chart + platform cards side by side */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
          <Card title="Engagement Rate by Platform" subtitle="Avg % per post">
            {agg.loading
              ? <div className="skeleton" style={{ height: '240px' }} />
              : <SocialChart data={platforms} />
            }
          </Card>

          <Card title="Platform Breakdown">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {agg.loading && Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: '52px', borderRadius: '8px' }} />
              ))}
              {platforms.map(p => (
                <div key={p.platform} style={{
                  display: 'flex', alignItems: 'center', gap: '12px',
                  padding: '10px 12px',
                  background: 'var(--bg-elevated)',
                  borderRadius: '8px',
                  border: '1px solid var(--border)',
                }}>
                  <div style={{
                    width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0,
                    background: PLATFORM_COLORS[p.platform] || 'var(--accent)',
                  }} />
                  <span style={{ fontWeight: 500, fontSize: '13px', color: 'var(--text-1)', textTransform: 'capitalize', minWidth: '80px' }}>
                    {p.platform}
                  </span>
                  <div style={{ display: 'flex', gap: '12px', marginLeft: 'auto', fontSize: '12px' }}>
                    <span style={{ color: 'var(--text-3)' }}>❤ <span style={{ color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{fmt(p.total_likes)}</span></span>
                    <span style={{ color: 'var(--text-3)' }}>👁 <span style={{ color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{fmt(p.total_reach)}</span></span>
                    <Badge label={`${p.avg_engagement_rate}%`} variant={p.avg_engagement_rate > 5 ? 'green' : 'amber'} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Raw posts table */}
        <Card title="Recent Posts" subtitle={`${posts.length} posts`}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border)' }}>
                  {['Platform', 'Post ID', 'Likes', 'Comments', 'Shares', 'Reach', 'Engagement'].map(h => (
                    <th key={h} style={{
                      padding: '8px 12px', textAlign: h === 'Platform' || h === 'Post ID' ? 'left' : 'right',
                      color: 'var(--text-3)', fontWeight: 500, fontSize: '10px',
                      letterSpacing: '0.06em', textTransform: 'uppercase',
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {raw.loading && Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                    {Array.from({ length: 7 }).map((_, j) => (
                      <td key={j} style={{ padding: '9px 12px' }}>
                        <div className="skeleton" style={{ height: '12px' }} />
                      </td>
                    ))}
                  </tr>
                ))}
                {!raw.loading && posts.slice(0, 20).map((p, i) => (
                  <tr key={i} style={{ borderBottom: i < 19 ? '1px solid var(--border)' : 'none' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <td style={{ padding: '9px 12px' }}>
                      <Badge label={p.platform} variant={platformVariant(p.platform)} dot />
                    </td>
                    <td style={{ padding: '9px 12px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)' }}>#{p.post_id}</td>
                    <td style={{ padding: '9px 12px', textAlign: 'right', color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{fmt(p.likes)}</td>
                    <td style={{ padding: '9px 12px', textAlign: 'right', color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{fmt(p.comments)}</td>
                    <td style={{ padding: '9px 12px', textAlign: 'right', color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{fmt(p.shares)}</td>
                    <td style={{ padding: '9px 12px', textAlign: 'right', color: 'var(--text-2)', fontFamily: 'var(--font-mono)' }}>{fmt(p.reach)}</td>
                    <td style={{ padding: '9px 12px', textAlign: 'right' }}>
                      <Badge label={`${p.engagement_rate}%`} variant={p.engagement_rate > 5 ? 'green' : p.engagement_rate > 2 ? 'amber' : 'gray'} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}
