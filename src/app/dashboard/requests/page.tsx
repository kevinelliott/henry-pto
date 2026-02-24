import { createClient } from '@/lib/supabase/server'

export default async function MyRequests() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: requests } = await supabase
    .from('leave_requests')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: false })

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>My Requests</h1>
          <p style={{ color: '#8b949e', fontSize: '14px' }}>All your submitted leave requests</p>
        </div>
        <a href="/dashboard/request" style={{ backgroundColor: '#238636', color: '#fff', padding: '8px 20px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>
          + New Request
        </a>
      </div>

      <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', overflow: 'hidden' }}>
        {!requests || requests.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 32px', color: '#8b949e' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>📭</div>
            <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px', color: '#e6edf3' }}>No requests yet</div>
            <div style={{ fontSize: '14px' }}>Submit your first leave request to get started.</div>
            <a href="/dashboard/request" style={{ display: 'inline-block', marginTop: '16px', backgroundColor: '#238636', color: '#fff', padding: '8px 20px', borderRadius: '6px', textDecoration: 'none', fontSize: '13px' }}>Submit Request →</a>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ backgroundColor: '#161b22' }}>
                {['Type', 'Start', 'End', 'Days', 'Status', 'Submitted'].map((h) => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#8b949e', fontSize: '12px', fontWeight: 600, borderBottom: '1px solid #30363d', letterSpacing: '0.05em' }}>{h.toUpperCase()}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {requests.map((req) => (
                <tr key={req.id} style={{ borderBottom: '1px solid #21262d' }}>
                  <td style={{ padding: '12px 16px', textTransform: 'capitalize', fontWeight: 500 }}>{req.type}</td>
                  <td style={{ padding: '12px 16px', color: '#8b949e' }}>{new Date(req.start_date).toLocaleDateString()}</td>
                  <td style={{ padding: '12px 16px', color: '#8b949e' }}>{new Date(req.end_date).toLocaleDateString()}</td>
                  <td style={{ padding: '12px 16px', color: '#8b949e' }}>{req.days_requested}</td>
                  <td style={{ padding: '12px 16px' }}><StatusBadge status={req.status} /></td>
                  <td style={{ padding: '12px 16px', color: '#8b949e' }}>{new Date(req.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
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
    <span style={{ backgroundColor: c.bg, color: c.color, fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '12px', textTransform: 'uppercase' as const }}>
      {status}
    </span>
  )
}
