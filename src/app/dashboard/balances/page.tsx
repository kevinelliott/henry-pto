import Link from 'next/link'

const employees = [
  { name: 'Sarah Kim', role: 'Engineer', vacation: { total: 15, used: 3 }, sick: { total: 10, used: 0 }, personal: { total: 3, used: 1 } },
  { name: 'Marcus Torres', role: 'Designer', vacation: { total: 15, used: 8 }, sick: { total: 10, used: 2 }, personal: { total: 3, used: 0 } },
  { name: 'Priya Mehta', role: 'Manager', vacation: { total: 20, used: 5 }, sick: { total: 10, used: 1 }, personal: { total: 5, used: 2 } },
  { name: 'Alex Johnson', role: 'Engineer', vacation: { total: 15, used: 10 }, sick: { total: 10, used: 0 }, personal: { total: 3, used: 0 } },
  { name: 'David Park', role: 'Sales', vacation: { total: 15, used: 2 }, sick: { total: 10, used: 3 }, personal: { total: 3, used: 1 } },
  { name: 'Lisa Chen', role: 'Engineer', vacation: { total: 15, used: 0 }, sick: { total: 10, used: 4 }, personal: { total: 3, used: 0 } },
]

function BalanceBar({ used, total, color }: { used: number; total: number; color: string }) {
  const pct = Math.round((used / total) * 100)
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: '#8b949e', marginBottom: '4px' }}>
        <span>{used} used</span><span>{total - used} left</span>
      </div>
      <div style={{ height: '6px', backgroundColor: '#21262d', borderRadius: '3px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, backgroundColor: color, borderRadius: '3px' }} />
      </div>
    </div>
  )
}

export default function Balances() {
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
          { href: '/dashboard/balances', label: '📊 Balances', active: true },
          { href: '/dashboard/calendar', label: '📅 Calendar' },
          { href: '/dashboard/employees', label: '👥 Employees' },
          { href: '/dashboard/settings', label: '⚙️ Settings' },
        ].map((item) => (
          <Link key={item.href} href={item.href} style={{ display: 'block', padding: '10px 16px', fontSize: '14px', color: item.active ? '#e6edf3' : '#8b949e', backgroundColor: item.active ? '#21262d' : 'transparent', textDecoration: 'none', borderLeft: item.active ? '2px solid #238636' : '2px solid transparent' }}>{item.label}</Link>
        ))}
      </div>
      <div style={{ flex: 1, padding: '32px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 4px' }}>Leave Balances</h1>
        <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '24px' }}>2026 — remaining days per employee</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {employees.map((emp) => (
            <div key={emp.name} style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px' }}>
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontWeight: 600, fontSize: '15px' }}>{emp.name}</div>
                <div style={{ color: '#8b949e', fontSize: '12px' }}>{emp.role}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <div style={{ fontSize: '12px', color: '#1f6feb', marginBottom: '6px', fontWeight: 600 }}>VACATION</div>
                  <BalanceBar used={emp.vacation.used} total={emp.vacation.total} color="#1f6feb" />
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#f85149', marginBottom: '6px', fontWeight: 600 }}>SICK</div>
                  <BalanceBar used={emp.sick.used} total={emp.sick.total} color="#f85149" />
                </div>
                <div>
                  <div style={{ fontSize: '12px', color: '#d29922', marginBottom: '6px', fontWeight: 600 }}>PERSONAL</div>
                  <BalanceBar used={emp.personal.used} total={emp.personal.total} color="#d29922" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
