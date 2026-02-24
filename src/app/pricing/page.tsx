import Link from 'next/link'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Perfect for tiny teams',
    features: ['Up to 5 employees', 'Unlimited leave requests', 'Manager approvals', 'Team calendar', 'Email notifications'],
    cta: 'Start free',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$9',
    period: '/mo',
    desc: 'For growing teams',
    features: ['Up to 25 employees', 'Everything in Free', 'REST API v1', 'MCP endpoint', 'Custom leave types', 'Shareable request links'],
    cta: 'Start Pro',
    highlight: true,
  },
  {
    name: 'Team',
    price: '$29',
    period: '/mo',
    desc: 'For bigger teams',
    features: ['Unlimited employees', 'Everything in Pro', 'Advanced reporting', 'Bulk import via CSV', 'Priority email support'],
    cta: 'Start Team',
    highlight: false,
  },
  {
    name: 'Business',
    price: '$79',
    period: '/mo',
    desc: 'For enterprise needs',
    features: ['Everything in Team', 'SSO (Google Workspace)', 'Custom domain', 'Dedicated support', 'SLA guarantee', 'Audit logs'],
    cta: 'Contact us',
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <div style={{ backgroundColor: '#0d1117', color: '#e6edf3', minHeight: '100vh', padding: '0 0 80px' }}>
      <nav style={{ borderBottom: '1px solid #30363d', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#e6edf3' }}>
          <span>🏖️</span><span style={{ fontWeight: 700 }}>henry-pto</span>
        </Link>
        <Link href="/dashboard" style={{ backgroundColor: '#238636', color: '#fff', padding: '6px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>Dashboard →</Link>
      </nav>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 32px 0', textAlign: 'center' }}>
        <h1 style={{ fontSize: '42px', fontWeight: 800, marginBottom: '16px' }}>Simple, flat pricing</h1>
        <p style={{ color: '#8b949e', fontSize: '18px', marginBottom: '48px' }}>No per-seat fees. No surprises. Cancel anytime.</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', textAlign: 'left' }}>
          {plans.map((plan) => (
            <div key={plan.name} style={{
              backgroundColor: plan.highlight ? '#0d1117' : '#161b22',
              border: `1px solid ${plan.highlight ? '#238636' : '#30363d'}`,
              borderRadius: '10px',
              padding: '28px',
              position: 'relative',
            }}>
              {plan.highlight && (
                <div style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', backgroundColor: '#238636', color: '#fff', fontSize: '11px', fontWeight: 700, padding: '3px 12px', borderRadius: '20px' }}>MOST POPULAR</div>
              )}
              <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{plan.name}</div>
              <div style={{ fontSize: '13px', color: '#8b949e', marginBottom: '16px' }}>{plan.desc}</div>
              <div style={{ marginBottom: '24px' }}>
                <span style={{ fontSize: '36px', fontWeight: 800, color: plan.highlight ? '#238636' : '#e6edf3' }}>{plan.price}</span>
                <span style={{ fontSize: '14px', color: '#8b949e' }}>{plan.period}</span>
              </div>
              <Link href="/dashboard" style={{
                display: 'block', textAlign: 'center',
                backgroundColor: plan.highlight ? '#238636' : '#21262d',
                color: '#fff', padding: '10px', borderRadius: '6px',
                textDecoration: 'none', fontSize: '14px', fontWeight: 600,
                border: plan.highlight ? 'none' : '1px solid #30363d',
                marginBottom: '24px',
              }}>{plan.cta}</Link>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {plan.features.map((f) => (
                  <li key={f} style={{ fontSize: '13px', color: '#8b949e', padding: '6px 0', borderTop: '1px solid #21262d', display: 'flex', gap: '8px' }}>
                    <span style={{ color: '#238636' }}>✓</span>{f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
