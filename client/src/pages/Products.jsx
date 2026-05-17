import { useState, useCallback } from 'react'
import { ArrowUpDown } from 'lucide-react'
import Topbar  from '../components/layout/Topbar'
import Card    from '../components/ui/Card'
import Badge   from '../components/ui/Badge'
import { useApi }   from '../hooks/useApi'
import { getProducts, getCategories } from '../api/client'

const fmt = (n, prefix = '') => n != null ? `${prefix}${Number(n).toLocaleString()}` : '—'

const ratingVariant = r => r >= 4.5 ? 'green' : r >= 3.5 ? 'amber' : 'red'

const SORTS = [
  { key: 'revenue_est', label: 'Revenue' },
  { key: 'rating',      label: 'Rating'  },
  { key: 'price',       label: 'Price'   },
  { key: 'stock',       label: 'Stock'   },
]

const TH = ({ children, style = {} }) => (
  <th style={{
    padding: '10px 14px',
    textAlign: 'left',
    color: 'var(--text-3)',
    fontWeight: 500,
    fontSize: '10px',
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
    borderBottom: '1px solid var(--border)',
    ...style,
  }}>{children}</th>
)

const TD = ({ children, style = {} }) => (
  <td style={{ padding: '11px 14px', fontSize: '13px', ...style }}>
    {children}
  </td>
)

export default function Products() {
  const [category, setCategory] = useState('')
  const [sort,     setSort]     = useState('revenue_est')
  const [tick,     setTick]     = useState(0)

  const { data, loading, refetch } = useApi(
    () => getProducts({ category: category || undefined, sort, limit: 100 }),
    [category, sort, tick]
  )
  const cats = useApi(getCategories, [])

  const products   = data?.data || []
  const categories = cats.data?.data || []

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Topbar
        title="Products"
        subtitle={`${data?.count ?? '—'} products · DummyJSON API`}
        onRefresh={() => setTick(t => t + 1)}
        loading={loading}
      />

      <div style={{ padding: '20px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: '14px' }}>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {/* Category filter */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {[{ category: '', count: data?.count }].concat(categories).map(c => (
              <button
                key={c.category}
                onClick={() => setCategory(c.category)}
                style={{
                  padding: '5px 12px', borderRadius: '7px',
                  fontSize: '12px', cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  background: category === c.category ? 'var(--accent)'        : 'var(--bg-card)',
                  color:      category === c.category ? '#fff'                  : 'var(--text-2)',
                  border:     `1px solid ${category === c.category ? 'var(--accent)' : 'var(--border)'}`,
                  transition: 'all 0.12s',
                  whiteSpace: 'nowrap',
                }}
              >
                {c.category || 'All'} {c.count != null ? `(${c.count})` : ''}
              </button>
            ))}
          </div>

          {/* Sort */}
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '6px', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-3)' }}>Sort:</span>
            {SORTS.map(s => (
              <button
                key={s.key}
                onClick={() => setSort(s.key)}
                style={{
                  padding: '5px 10px', borderRadius: '7px',
                  fontSize: '11px', cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                  background: sort === s.key ? 'var(--bg-elevated)' : 'transparent',
                  color:      sort === s.key ? 'var(--text-1)'      : 'var(--text-3)',
                  border: `1px solid ${sort === s.key ? 'var(--border-soft)' : 'transparent'}`,
                  transition: 'all 0.12s',
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <Card style={{ flex: 1, overflow: 'auto', padding: 0 }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ position: 'sticky', top: 0, background: 'var(--bg-card)', zIndex: 1 }}>
                <tr>
                  <TH>#</TH>
                  <TH>Product</TH>
                  <TH>Category</TH>
                  <TH>Brand</TH>
                  <TH style={{ textAlign: 'right' }}>Price</TH>
                  <TH style={{ textAlign: 'right' }}>Rating</TH>
                  <TH style={{ textAlign: 'right' }}>Stock</TH>
                  <TH style={{ textAlign: 'right' }}>Discount</TH>
                  <TH style={{ textAlign: 'right' }}>Est. Revenue</TH>
                </tr>
              </thead>
              <tbody>
                {loading && Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i} style={{ borderBottom: '1px solid var(--border)' }}>
                    {Array.from({ length: 9 }).map((_, j) => (
                      <td key={j} style={{ padding: '11px 14px' }}>
                        <div className="skeleton" style={{ height: '13px', width: j === 1 ? '140px' : '60px' }} />
                      </td>
                    ))}
                  </tr>
                ))}
                {!loading && products.map((p, i) => (
                  <tr
                    key={p.product_id}
                    className="animate-in"
                    style={{
                      borderBottom: i < products.length - 1 ? '1px solid var(--border)' : 'none',
                      transition: 'background 0.1s',
                      animationDelay: `${Math.min(i * 20, 300)}ms`,
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-elevated)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <TD style={{ color: 'var(--text-4)', fontFamily: 'var(--font-mono)', width: '40px' }}>
                      {i + 1}
                    </TD>
                    <TD>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {p.thumbnail && (
                          <img src={p.thumbnail} alt="" style={{
                            width: '32px', height: '32px', borderRadius: '6px',
                            objectFit: 'cover', flexShrink: 0,
                            background: 'var(--bg-elevated)',
                          }} />
                        )}
                        <span style={{
                          color: 'var(--text-1)', fontWeight: 500,
                          overflow: 'hidden', textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap', maxWidth: '180px', display: 'block',
                        }} title={p.title}>
                          {p.title}
                        </span>
                      </div>
                    </TD>
                    <TD><Badge label={p.category} variant="blue" /></TD>
                    <TD style={{ color: 'var(--text-2)' }}>{p.brand}</TD>
                    <TD style={{ textAlign: 'right', color: 'var(--text-1)', fontFamily: 'var(--font-mono)' }}>
                      ${Number(p.price).toFixed(2)}
                    </TD>
                    <TD style={{ textAlign: 'right' }}>
                      <Badge label={`${p.rating} ★`} variant={ratingVariant(p.rating)} />
                    </TD>
                    <TD style={{
                      textAlign: 'right',
                      fontFamily: 'var(--font-mono)',
                      color: p.stock < 20 ? 'var(--red)' : p.stock < 50 ? 'var(--amber)' : 'var(--text-2)',
                    }}>
                      {p.stock}
                    </TD>
                    <TD style={{ textAlign: 'right' }}>
                      {p.discount_pct > 0 && <Badge label={`-${Number(p.discount_pct).toFixed(0)}%`} variant="amber" />}
                    </TD>
                    <TD style={{
                      textAlign: 'right',
                      color: 'var(--green)', fontFamily: 'var(--font-mono)', fontWeight: 600,
                    }}>
                      ${Number(p.revenue_est).toLocaleString()}
                    </TD>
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
