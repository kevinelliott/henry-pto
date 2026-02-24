import Link from 'next/link'

const features = [
  { icon: '📋', title: 'Leave Request Flow', desc: 'Employees submit vacation, sick, and personal leave requests with start/end dates, reason, and coverage notes. Managers get instant email.' },
  { icon: '✅', title: 'One-Click Approvals', desc: 'Managers approve or deny requests from the dashboard or via email link. Status updates instantly across the team.' },
  { icon: '📊', title: 'Balance Tracking', desc: 'Every employee sees their remaining days for each leave type. Balances update automatically when requests are approved.' },
  { icon: '📅', title: 'Team Calendar', desc: 'See who\'s out and when. Color-coded by leave type. No more "wait, are you in next week?" Slack messages.' },
  { icon: '📧', title: 'Email Notifications', desc: 'Automatic emails on request submission, approval/denial, and upcoming leave reminders. Powered by Resend.' },
  { icon: '🔗', title: 'Shareable Request Links', desc: 'Each employee gets a unique /request/[token] URL to submit leave without needing a login. Perfect for contractors.' },
  { icon: '📡', title: 'REST API v1', desc: 'Full CRUD API for leave requests, employees, and balances. Bearer token auth. Build integrations with your HR tools.' },
  { icon: '🤖', title: 'MCP Endpoint', desc: '5 MCP tools for AI agents: list_requests, approve_request, get_balances, add_employee, get_stats.' },
  { icon: '📈', title: 'Leave Analytics', desc: 'See leave trends by team, month, and type. Spot patterns before they become problems.' },
]

export default function Features() {
  return (
    <div style={{ backgroundColor: '#0d1117', color: '#e6edf3', minHeight: '100vh', padding: '0 0 80px' }}>
      <nav style={{ borderBottom: '1px solid #30363d', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#e6edf3' }}>
          <span>🏖️</span><span style={{ fontWeight: 700 }}>henry-pto</span>
        </Link>
        <Link href="/dashboard" style={{ backgroundColor: '#238636', color: '#fff', padding: '6px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>Dashboard →</Link>
      </nav>
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '60px 32px 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '42px', fontWeight: 800, marginBottom: '16px' }}>Everything your team needs</h1>
          <p style={{ color: '#8b949e', fontSize: '18px' }}>Built for small teams that want simple, not enterprise complexity.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {features.map((f) => (
            <div key={f.title} style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '24px' }}>
              <div style={{ fontSize: '28px', marginBottom: '12px' }}>{f.icon}</div>
              <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>{f.title}</div>
              <div style={{ fontSize: '14px', color: '#8b949e', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '60px' }}>
          <Link href="/pricing" style={{ backgroundColor: '#238636', color: '#fff', padding: '12px 32px', borderRadius: '8px', textDecoration: 'none', fontSize: '16px', fontWeight: 600, display: 'inline-block' }}>
            See pricing →
          </Link>
        </div>
      </div>
    </div>
  )
}
