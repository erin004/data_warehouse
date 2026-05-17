import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, ShoppingBag, Share2,
  BarChart2, Megaphone, Settings, ChevronLeft,
  Zap, Database
} from 'lucide-react'

const NAV = [
  { to: '/',         icon: LayoutDashboard, label: 'Overview'    },
  { to: '/products', icon: ShoppingBag,     label: 'Products'    },
  { to: '/social',   icon: Share2,          label: 'Social'      },
  { to: '/traffic',  icon: BarChart2,       label: 'Traffic'     },
  { to: '/ads',      icon: Megaphone,       label: 'Competitor'  },
  { to: '/pipeline', icon: Database,        label: 'Pipeline'    },
]

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside style={{
      width: collapsed ? '60px' : '216px',
      background: 'var(--bg-card)',
      borderRight: '1px solid var(--border)',
      transition: 'width 0.22s cubic-bezier(.4,0,.2,1)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      height: '100vh',
      position: 'sticky',
      top: 0,
      overflow: 'hidden',
      zIndex: 20,
    }}>
      {/* Logo */}
      <div style={{
        minHeight: '60px',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: collapsed ? '0 14px' : '0 16px',
        borderBottom: '1px solid var(--border)',
        flexShrink: 0,
      }}>
        <div style={{
          width: '30px', height: '30px', flexShrink: 0,
          background: 'var(--accent)', borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Zap size={15} color="#fff" strokeWidth={2.5} />
        </div>
        {!collapsed && (
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-1)', letterSpacing: '-0.02em', whiteSpace: 'nowrap' }}>
              MarketDW
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-3)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap' }}>
              data warehouse
            </div>
          </div>
        )}
      </div>

      {/* Nav links */}
      <nav style={{ flex: 1, padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: '2px', overflowY: 'auto' }}>
        {NAV.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            title={collapsed ? label : undefined}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '9px',
              padding: collapsed ? '10px 0' : '9px 11px',
              justifyContent: collapsed ? 'center' : 'flex-start',
              borderRadius: '8px',
              textDecoration: 'none',
              color:      isActive ? 'var(--text-1)' : 'var(--text-2)',
              background: isActive ? 'var(--bg-elevated)' : 'transparent',
              fontSize: '13px',
              fontWeight: isActive ? 500 : 400,
              transition: 'all 0.12s',
              position: 'relative',
              whiteSpace: 'nowrap',
            })}
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span style={{
                    position: 'absolute', left: 0, top: '18%', height: '64%',
                    width: '3px', background: 'var(--accent)', borderRadius: '0 3px 3px 0',
                  }} />
                )}
                <Icon size={15} strokeWidth={isActive ? 2.5 : 2} style={{ flexShrink: 0 }} />
                {!collapsed && label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Divider + Settings */}
      <div style={{ borderTop: '1px solid var(--border)', padding: '8px' }}>
        <button
          onClick={onToggle}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          style={{
            width: '100%',
            padding: collapsed ? '9px 0' : '9px 11px',
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            color: 'var(--text-3)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: collapsed ? 'center' : 'flex-start',
            gap: '8px',
            fontSize: '12px',
            fontFamily: 'var(--font-sans)',
            transition: 'all 0.12s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-elevated)'; e.currentTarget.style.color = 'var(--text-2)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent';        e.currentTarget.style.color = 'var(--text-3)' }}
        >
          <ChevronLeft
            size={14}
            style={{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.22s', flexShrink: 0 }}
          />
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </aside>
  )
}
