import Link from 'next/link'

const leaves = [
  { name: 'Alex Johnson', type: 'Vacation', start: 28, end: 35, color: '#1f6feb' },
  { name: 'Sarah Kim', type: 'Vacation', start: 31, end: 35, color: '#1f6feb' },
  { name: 'Marcus Torres', type: 'Sick', start: 25, end: 25, color: '#f85149' },
  { name: 'David Park', type: 'Personal', start: 34, end: 34, color: '#d29922' },
]

export default function Calendar() {
  const days = Array.from({ length: 28 }, (_, i) => i + 1) // March 2026
  return (
    <div style={{ backgroundColor: '#0d1117', color: '#e6edf3', minHeight: '100vh', display: 'flex' }}>
      <div style={{ width: '220px', backgroundColor: '#161b22', borderRight: '1px solid #30363d', padding: '20px 0', flexShrink: 0 }}>
        <div style={{ padding: '0 16px 20px', borderBottom: '1px solid #30363d', marginBottom: '12px' }}>
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#e6edf3' }}>
            <span>🏖️</span><span style={{ fontWeight: 700, fontSize: '16px' }}>henry-pto</span>
          </Link>
        </div>
        {[
          { href: '/dashboard', label: '🏠 Overview' },
          { href: '/dashboard/requests', label: '📋 Requests' },
          { href: '/dashboard/balances', label: '📊 Balances' },
          { href: '/dashboard/calendar', label: '📅 Calendar', active: true },
          { href: '/dashboard/employees', label: '👥 Employees' },
          { href: '/dashboard/settings', label: '⚙️ Settings' },
        ].map((item) => (
          <Link key={item.href} href={item.href} style={{ display: 'block', padding: '10px 16px', fontSize: '14px', color: item.active ? '#e6edf3' : '#8b949e', backgroundColor: item.active ? '#21262d' : 'transparent', textDecoration: 'none', borderLeft: item.active ? '2px solid #238636' : '2px solid transparent' }}>{item.label}</Link>
        ))}
      </div>
      <div style={{ flex: 1, padding: '32px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 4px' }}>Team Calendar</h1>
        <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '24px' }}>March 2026 — who&apos;s out and when</p>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
          {[['#1f6feb', 'Vacation'], ['#f85149', 'Sick'], ['#d29922', 'Personal']].map(([color, label]) => (
            <div key={label} style={{ display: 'flex', gap: '6px', alignItems: 'center', fontSize: '13px', color: '#8b949e' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: color, borderRadius: '2px' }} />
              {label}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px', marginBottom: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', marginBottom: '8px' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} style={{ textAlign: 'center', fontSize: '12px', color: '#8b949e', padding: '8px 0', fontWeight: 600 }}>{d}</div>
            ))}
          </div>
          {/* First row starts on Sunday (March 1 = Sunday in 2026) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px' }}>
            {days.map((day) => {
              const hasLeave = leaves.filter(l => {
                const startDay = l.start - 27 // relative to march
                const endDay = l.end - 27
                return day >= startDay && day <= endDay
              })
              return (
                <div key={day} style={{
                  padding: '8px 4px',
                  textAlign: 'center',
                  fontSize: '13px',
                  borderRadius: '4px',
                  position: 'relative',
                  backgroundColor: hasLeave.length > 0 ? hasLeave[0].color + '22' : 'transparent',
                  border: hasLeave.length > 0 ? `1px solid ${hasLeave[0].color}44` : '1px solid transparent',
                  color: hasLeave.length > 0 ? hasLeave[0].color : '#e6edf3',
                  fontWeight: hasLeave.length > 0 ? 600 : 400,
                }}>
                  {day}
                </div>
              )
            })}
          </div>
        </div>

        {/* Upcoming leaves list */}
        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: 600, margin: '0 0 16px' }}>Approved Leave</h2>
          {leaves.map((l) => (
            <div key={l.name + l.start} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid #21262d' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '10px', height: '10px', backgroundColor: l.color, borderRadius: '2px' }} />
                <span style={{ fontSize: '14px', fontWeight: 600 }}>{l.name}</span>
                <span style={{ fontSize: '12px', color: '#8b949e', backgroundColor: '#21262d', padding: '2px 8px', borderRadius: '4px' }}>{l.type}</span>
              </div>
              <span style={{ fontSize: '13px', color: '#8b949e' }}>Mar {l.start - 27}–{l.end - 27}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
