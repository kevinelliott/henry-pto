import Link from 'next/link'

const employees = [
  { id: 'e1', name: 'Priya Mehta', email: 'priya@acme.com', role: 'manager', dept: 'Engineering' },
  { id: 'e2', name: 'Sarah Kim', email: 'sarah@acme.com', role: 'employee', dept: 'Engineering' },
  { id: 'e3', name: 'Marcus Torres', email: 'marcus@acme.com', role: 'employee', dept: 'Design' },
  { id: 'e4', name: 'Alex Johnson', email: 'alex@acme.com', role: 'employee', dept: 'Engineering' },
  { id: 'e5', name: 'David Park', email: 'david@acme.com', role: 'employee', dept: 'Sales' },
  { id: 'e6', name: 'Lisa Chen', email: 'lisa@acme.com', role: 'employee', dept: 'Engineering' },
]

export default function Employees() {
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
          { href: '/dashboard/calendar', label: '📅 Calendar' },
          { href: '/dashboard/employees', label: '👥 Employees', active: true },
          { href: '/dashboard/settings', label: '⚙️ Settings' },
        ].map((item) => (
          <Link key={item.href} href={item.href} style={{ display: 'block', padding: '10px 16px', fontSize: '14px', color: item.active ? '#e6edf3' : '#8b949e', backgroundColor: item.active ? '#21262d' : 'transparent', textDecoration: 'none', borderLeft: item.active ? '2px solid #238636' : '2px solid transparent' }}>{item.label}</Link>
        ))}
      </div>
      <div style={{ flex: 1, padding: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 4px' }}>Employees</h1>
            <p style={{ color: '#8b949e', fontSize: '14px', margin: 0 }}>{employees.length} team members</p>
          </div>
          <button style={{ backgroundColor: '#238636', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>+ Add Employee</button>
        </div>

        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #30363d' }}>
                {['Name', 'Email', 'Department', 'Role', 'Request Link', 'Actions'].map((h) => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#8b949e', fontSize: '12px', fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id} style={{ borderBottom: '1px solid #21262d' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 600 }}>{emp.name}</td>
                  <td style={{ padding: '12px 16px', color: '#8b949e', fontSize: '13px' }}>{emp.email}</td>
                  <td style={{ padding: '12px 16px', color: '#8b949e' }}>{emp.dept}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{
                      backgroundColor: emp.role === 'manager' ? '#0f2d14' : '#21262d',
                      color: emp.role === 'manager' ? '#238636' : '#8b949e',
                      padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: 600,
                    }}>{emp.role}</span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <code style={{ backgroundColor: '#21262d', padding: '3px 8px', borderRadius: '4px', fontSize: '12px', color: '#8b949e' }}>/request/{emp.id}</code>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button style={{ backgroundColor: '#21262d', color: '#8b949e', border: '1px solid #30363d', borderRadius: '4px', padding: '4px 10px', fontSize: '12px', cursor: 'pointer' }}>Edit</button>
                      <button style={{ backgroundColor: 'transparent', color: '#f85149', border: '1px solid #f85149', borderRadius: '4px', padding: '4px 10px', fontSize: '12px', cursor: 'pointer' }}>Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
