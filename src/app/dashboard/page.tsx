import { createClient } from '@/lib/supabase/server'

export default async function Dashboard() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const [{ data: requests }, { data: balances }, { data: profile }] = await Promise.all([
    supabase.from('leave_requests').select('*').eq('user_id', user!.id).order('created_at', { ascending: false }).limit(5),
    supabase.from('leave_balances').select('*').eq('user_id', user!.id).eq('year', new Date().getFullYear()).single(),
    supabase.from('profiles').select('*').eq('id', user!.id).single(),
  ])

  const { data: policy } = await supabase.from('leave_policies').select('*').limit(1).single()

  const pendingCount = requests?.filter(r => r.status === 'pending').length ?? 0
  const approvedCount = requests?.filter(r => r.status === 'approved').length ?? 0

  const vacationUsed = balances?.vacation_used ?? 0
  const sickUsed = balances?.sick_used ?? 0
  const personalUsed = balances?.personal_used ?? 0
  const vacationTotal = policy?.vacation_days ?? 15
  const sickTotal = policy?.sick_days ?? 10
  const personalTotal = policy?.personal_days ?? 3

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '4px' }}>
          Good morning, {profile?.full_name?.split(' ')[0] || 'there'} 👋
        </h1>
        <p style={{ color: '#8b949e', fontSize: '14px' }}>Here&apos;s your leave overview for {new Date().getFullYear()}</p>
      </div>

      {/* Balance cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
        {[
          { label: 'Vacation', used: vacationUsed, total: vacationTotal, color: '#1f6feb' },
          { label: 'Sick', used: sickUsed, total: sickTotal, color: '#d29922' },
          { label: 'Personal', used: personalUsed, total: personalTotal, color: '#8957e5' },
        ].map((b) => (
          <div key={b.label} style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px' }}>
            <div style={{ fontSize: '13px', color: '#8b949e', marginBottom: '8px', fontWeight: 600 }}>{b.label.toUpperCase()}</div>
            <div style={{ fontSize: '28px', fontWeight: 700, color: b.color, marginBottom: '4px' }}>
              {b.total - b.used}
            </div>
            <div style={{ fontSize: '12px', color: '#8b949e' }}>days remaining</div>
            <div style={{ marginTop: '12px', height: '4px', backgroundColor: '#21262d', borderRadius: '2px' }}>
              <div style={{ height: '100%', backgroundColor: b.color, borderRadius: '2px', width: `${Math.min((b.used / b.total) * 100, 100)}%` }} />
            </div>
            <div style={{ fontSize: '11px', color: '#8b949e', marginTop: '6px' }}>{b.used} of {b.total} used</div>
          </div>
        ))}
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '32px' }}>
        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px' }}>
          <div style={{ fontSize: '13px', color: '#8b949e', marginBottom: '8px' }}>PENDING REQUESTS</div>
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#d29922' }}>{pendingCount}</div>
        </div>
        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px' }}>
          <div style={{ fontSize: '13px', color: '#8b949e', marginBottom: '8px' }}>APPROVED THIS YEAR</div>
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#238636' }}>{approvedCount}</div>
        </div>
      </div>

      {/* Recent requests */}
      <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px' }}>
        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span>Recent Requests</span>
          <a href="/dashboard/requests" style={{ fontSize: '13px', color: '#2ea043', textDecoration: 'none' }}>View all →</a>
        </div>
        {!requests || requests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 0', color: '#8b949e' }}>
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>📭</div>
            <div style={{ fontSize: '14px' }}>No requests yet</div>
            <a href="/dashboard/request" style={{ display: 'inline-block', marginTop: '12px', backgroundColor: '#238636', color: '#fff', padding: '8px 20px', borderRadius: '6px', textDecoration: 'none', fontSize: '13px' }}>Submit your first request →</a>
          </div>
        ) : (
          requests.map((req) => (
            <div key={req.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderTop: '1px solid #21262d' }}>
              <div>
                <span style={{ fontWeight: 600, fontSize: '14px', textTransform: 'capitalize' }}>{req.type}</span>
                <span style={{ color: '#8b949e', fontSize: '13px', marginLeft: '12px' }}>
                  {new Date(req.start_date).toLocaleDateString()} {req.start_date !== req.end_date ? `– ${new Date(req.end_date).toLocaleDateString()}` : ''}
                </span>
              </div>
              <StatusBadge status={req.status} />
            </div>
          ))
        )}
      </div>
    </div>
  )
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, { bg: string; color: string }> = {
    pending: { bg: '#2d2200', color: '#d29922' },
    approved: { bg: '#0d1b0d', color: '#238636' },
    denied: { bg: '#2d1b1b', color: '#f85149' },
  }
  const c = colors[status] || colors.pending
  return (
    <span style={{ backgroundColor: c.bg, color: c.color, fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
      {status}
    </span>
  )
}
