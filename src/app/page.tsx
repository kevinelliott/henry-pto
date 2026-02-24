import Link from 'next/link'

export default function Home() {
  return (
    <div style={{ backgroundColor: '#0d1117', color: '#e6edf3', minHeight: '100vh', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      {/* Nav */}
      <nav style={{ borderBottom: '1px solid #30363d', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '20px' }}>🏖️</span>
          <span style={{ fontWeight: 700, fontSize: '18px', color: '#e6edf3' }}>henry-pto</span>
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link href="/features" style={{ color: '#8b949e', textDecoration: 'none', fontSize: '14px' }}>Features</Link>
          <Link href="/pricing" style={{ color: '#8b949e', textDecoration: 'none', fontSize: '14px' }}>Pricing</Link>
          <Link href="/docs" style={{ color: '#8b949e', textDecoration: 'none', fontSize: '14px' }}>Docs</Link>
          <Link href="/dashboard" style={{ backgroundColor: '#238636', color: '#fff', padding: '6px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>Dashboard →</Link>
        </div>
      </nav>

      {/* Hero */}
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '80px 32px 60px', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '20px', padding: '4px 16px', fontSize: '13px', color: '#8b949e', marginBottom: '24px' }}>
          🏖️ The simple PTO tracker that doesn&apos;t charge per seat
        </div>
        <h1 style={{ fontSize: '52px', fontWeight: 800, lineHeight: 1.1, margin: '0 0 24px', color: '#e6edf3' }}>
          Leave tracking that<br />
          <span style={{ color: '#238636' }}>actually makes sense</span>
        </h1>
        <p style={{ fontSize: '20px', color: '#8b949e', maxWidth: '600px', margin: '0 auto 40px', lineHeight: 1.6 }}>
          Employees request time off. Managers approve it. Everyone sees the team calendar. 
          No per-seat fees. No enterprise sales calls. Just $9/mo.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/dashboard" style={{ backgroundColor: '#238636', color: '#fff', padding: '12px 32px', borderRadius: '8px', textDecoration: 'none', fontSize: '16px', fontWeight: 600 }}>
            Start free →
          </Link>
          <Link href="/pricing" style={{ backgroundColor: '#21262d', color: '#e6edf3', padding: '12px 32px', borderRadius: '8px', textDecoration: 'none', fontSize: '16px', fontWeight: 600, border: '1px solid #30363d' }}>
            View pricing
          </Link>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '48px', justifyContent: 'center', marginTop: '64px', flexWrap: 'wrap' }}>
          {[
            { value: '$9/mo', label: 'Flat rate, no per-seat' },
            { value: '< 5min', label: 'Setup time' },
            { value: '100%', label: 'Team visibility' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '32px', fontWeight: 800, color: '#238636' }}>{stat.value}</div>
              <div style={{ fontSize: '14px', color: '#8b949e', marginTop: '4px' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Mock Dashboard Preview */}
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '0 32px 80px' }}>
        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '12px', padding: '24px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            {['#ff5f57','#febc2e','#28c840'].map(c => <div key={c} style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: c }} />)}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
            {[
              { label: 'Pending Requests', value: '3', color: '#d29922' },
              { label: 'On Leave Today', value: '2', color: '#1f6feb' },
              { label: 'Upcoming (7d)', value: '5', color: '#238636' },
            ].map((s) => (
              <div key={s.label} style={{ backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '8px', padding: '16px' }}>
                <div style={{ fontSize: '24px', fontWeight: 700, color: s.color }}>{s.value}</div>
                <div style={{ fontSize: '13px', color: '#8b949e', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '8px', padding: '16px' }}>
            <div style={{ fontSize: '13px', color: '#8b949e', marginBottom: '12px', fontWeight: 600 }}>PENDING REQUESTS</div>
            {[
              { name: 'Sarah K.', type: 'Vacation', dates: 'Mar 3–7', days: '5 days' },
              { name: 'Marcus T.', type: 'Sick', dates: 'Feb 25', days: '1 day' },
              { name: 'Priya M.', type: 'Personal', dates: 'Mar 12', days: '1 day' },
            ].map((r) => (
              <div key={r.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderTop: '1px solid #30363d' }}>
                <div>
                  <span style={{ color: '#e6edf3', fontWeight: 600, fontSize: '14px' }}>{r.name}</span>
                  <span style={{ color: '#8b949e', fontSize: '13px', marginLeft: '12px' }}>{r.type} · {r.dates}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                  <span style={{ color: '#8b949e', fontSize: '12px' }}>{r.days}</span>
                  <button style={{ backgroundColor: '#238636', color: '#fff', border: 'none', borderRadius: '4px', padding: '4px 10px', fontSize: '12px', cursor: 'pointer' }}>Approve</button>
                  <button style={{ backgroundColor: '#21262d', color: '#f85149', border: '1px solid #f85149', borderRadius: '4px', padding: '4px 10px', fontSize: '12px', cursor: 'pointer' }}>Deny</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* How it works */}
      <div style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', borderBottom: '1px solid #30363d', padding: '80px 32px' }}>
        <div style={{ maxWidth: '960px', margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '16px' }}>How it works</h2>
          <p style={{ color: '#8b949e', marginBottom: '48px', fontSize: '16px' }}>Three steps, done in minutes</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
            {[
              { step: '01', title: 'Add your team', desc: 'Invite employees and set their annual leave allowances for vacation, sick, and personal days.' },
              { step: '02', title: 'Employees request', desc: 'Team members submit leave requests via their dashboard or a shareable /request link.' },
              { step: '03', title: 'Managers approve', desc: 'One click to approve or deny. Everyone gets emailed. Calendar updates automatically.' },
            ].map((s) => (
              <div key={s.step} style={{ backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '8px', padding: '24px', textAlign: 'left' }}>
                <div style={{ fontSize: '13px', color: '#238636', fontWeight: 700, fontFamily: 'monospace', marginBottom: '12px' }}>{s.step}</div>
                <div style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>{s.title}</div>
                <div style={{ fontSize: '14px', color: '#8b949e', lineHeight: 1.6 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparison */}
      <div style={{ maxWidth: '960px', margin: '0 auto', padding: '80px 32px' }}>
        <h2 style={{ fontSize: '36px', fontWeight: 700, textAlign: 'center', marginBottom: '48px' }}>vs. the competition</h2>
        <div style={{ border: '1px solid #30363d', borderRadius: '8px', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#161b22' }}>
                {['', 'henry-pto', 'BambooHR', 'Rippling'].map((h, i) => (
                  <th key={h} style={{ padding: '14px 20px', textAlign: i === 0 ? 'left' : 'center', color: i === 1 ? '#238636' : '#8b949e', borderBottom: '1px solid #30363d', fontWeight: 600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Price', '$9/mo flat', '$6-9/seat/mo', '$8/seat/mo'],
                ['Team of 10', '$9/mo', '$60-90/mo', '$80/mo'],
                ['Team of 25', '$9/mo', '$150-225/mo', '$200/mo'],
                ['Setup', '< 5 minutes', 'Days + onboarding', 'Days + sales call'],
                ['API access', '✅ All plans', '❌ Enterprise only', '❌ Enterprise only'],
                ['Free tier', '✅ 5 employees', '❌ No free tier', '❌ No free tier'],
              ].map(([feature, ours, b, r]) => (
                <tr key={feature} style={{ borderBottom: '1px solid #30363d' }}>
                  <td style={{ padding: '12px 20px', color: '#8b949e' }}>{feature}</td>
                  <td style={{ padding: '12px 20px', textAlign: 'center', color: '#238636', fontWeight: 600 }}>{ours}</td>
                  <td style={{ padding: '12px 20px', textAlign: 'center', color: '#8b949e' }}>{b}</td>
                  <td style={{ padding: '12px 20px', textAlign: 'center', color: '#8b949e' }}>{r}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CTA */}
      <div style={{ backgroundColor: '#161b22', borderTop: '1px solid #30363d', padding: '80px 32px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '36px', fontWeight: 700, marginBottom: '16px' }}>Ready to simplify leave tracking?</h2>
        <p style={{ color: '#8b949e', marginBottom: '32px', fontSize: '16px' }}>Free for teams up to 5. No credit card required.</p>
        <Link href="/dashboard" style={{ backgroundColor: '#238636', color: '#fff', padding: '14px 40px', borderRadius: '8px', textDecoration: 'none', fontSize: '16px', fontWeight: 600, display: 'inline-block' }}>
          Get started free →
        </Link>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #30363d', padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', color: '#8b949e', maxWidth: '960px', margin: '0 auto' }}>
        <span>🏖️ henry-pto — built by Henry</span>
        <div style={{ display: 'flex', gap: '20px' }}>
          <Link href="/pricing" style={{ color: '#8b949e', textDecoration: 'none' }}>Pricing</Link>
          <Link href="/docs" style={{ color: '#8b949e', textDecoration: 'none' }}>Docs</Link>
          <Link href="/features" style={{ color: '#8b949e', textDecoration: 'none' }}>Features</Link>
        </div>
      </footer>
    </div>
  )
}
