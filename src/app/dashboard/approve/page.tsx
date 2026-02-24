'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

type Request = {
  id: string
  user_id: string
  type: string
  start_date: string
  end_date: string
  days_requested: number
  note: string | null
  status: string
  created_at: string
  profiles?: { full_name: string; email: string }
}

export default function ApprovePage() {
  const [requests, setRequests] = useState<Request[]>([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState<string | null>(null)
  const [comments, setComments] = useState<Record<string, string>>({})
  const supabase = createClient()

  async function load() {
    const { data } = await supabase
      .from('leave_requests')
      .select('*, profiles(full_name, email)')
      .eq('status', 'pending')
      .order('created_at', { ascending: true })
    setRequests((data as Request[]) ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  async function handleDecision(id: string, status: 'approved' | 'denied') {
    setProcessing(id)
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('leave_requests').update({
      status,
      reviewed_by: user?.id,
      reviewer_note: comments[id] || null,
      reviewed_at: new Date().toISOString(),
    }).eq('id', id)
    await load()
    setProcessing(null)
  }

  if (loading) return <div style={{ color: '#8b949e' }}>Loading...</div>

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>Approval Queue</h1>
        <p style={{ color: '#8b949e', fontSize: '14px' }}>{requests.length} pending request{requests.length !== 1 ? 's' : ''}</p>
      </div>

      {requests.length === 0 ? (
        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '60px 32px', textAlign: 'center' }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>✅</div>
          <div style={{ fontSize: '16px', fontWeight: 600, color: '#e6edf3', marginBottom: '8px' }}>All clear!</div>
          <div style={{ fontSize: '14px', color: '#8b949e' }}>No pending requests to review.</div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {requests.map((req) => (
            <div key={req.id} style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '4px' }}>
                    {req.profiles?.full_name || req.profiles?.email || 'Unknown'}
                  </div>
                  <div style={{ fontSize: '13px', color: '#8b949e' }}>
                    <span style={{ textTransform: 'capitalize', color: '#e6edf3' }}>{req.type}</span>
                    {' · '}
                    {new Date(req.start_date).toLocaleDateString()} – {new Date(req.end_date).toLocaleDateString()}
                    {' · '}
                    <strong>{req.days_requested} day{req.days_requested !== 1 ? 's' : ''}</strong>
                  </div>
                  {req.note && (
                    <div style={{ marginTop: '8px', fontSize: '13px', color: '#8b949e', fontStyle: 'italic' }}>
                      &ldquo;{req.note}&rdquo;
                    </div>
                  )}
                </div>
                <div style={{ fontSize: '12px', color: '#8b949e' }}>
                  {new Date(req.created_at).toLocaleDateString()}
                </div>
              </div>

              <div style={{ marginBottom: '12px' }}>
                <input
                  type="text"
                  placeholder="Optional comment..."
                  value={comments[req.id] || ''}
                  onChange={(e) => setComments(prev => ({ ...prev, [req.id]: e.target.value }))}
                  style={{ width: '100%', backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '6px', padding: '8px 12px', fontSize: '13px', color: '#e6edf3', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => handleDecision(req.id, 'approved')}
                  disabled={processing === req.id}
                  style={{ backgroundColor: '#238636', color: '#fff', border: 'none', borderRadius: '6px', padding: '8px 20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
                >
                  ✓ Approve
                </button>
                <button
                  onClick={() => handleDecision(req.id, 'denied')}
                  disabled={processing === req.id}
                  style={{ backgroundColor: '#21262d', color: '#f85149', border: '1px solid #f85149', borderRadius: '6px', padding: '8px 20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' }}
                >
                  ✗ Deny
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
