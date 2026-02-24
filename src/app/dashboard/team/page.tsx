import { createClient } from '@/lib/supabase/server'

export default async function Team() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profiles } = await supabase.from('profiles').select('*').order('full_name')
  const year = new Date().getFullYear()
  const { data: balances } = await supabase.from('leave_balances').select('*').eq('year', year)
  const { data: policy } = await supabase.from('leave_policies').select('*').limit(1).single()
  const { data: pending } = await supabase.from('leave_requests').select('*').eq('status', 'pending')

  const vacTotal = policy?.vacation_days ?? 15
  const sickTotal = policy?.sick_days ?? 10
  const personalTotal = policy?.personal_days ?? 3

  return (
    <div>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '4px' }}>Team</h1>
        <p style={{ color: '#8b949e', fontSize: '14px' }}>{profiles?.length ?? 0} members · {pending?.length ?? 0} pending requests</p>
      </div>

      <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
          <thead>
            <tr>
              {['Member', 'Role', 'Vacation', 'Sick', 'Personal', 'Pending'].map((h) => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', color: '#8b949e', fontSize: '12px', fontWeight: 600, borderBottom: '1px solid #30363d', letterSpacing: '0.05em' }}>{h.toUpperCase()}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(profiles ?? []).map((p) => {
              const bal = balances?.find(b => b.user_id === p.id)
              const pCount = pending?.filter(r => r.user_id === p.id).length ?? 0
              const vacRem = vacTotal - (bal?.vacation_used ?? 0)
              const sickRem = sickTotal - (bal?.sick_used ?? 0)
              const personalRem = personalTotal - (bal?.personal_used ?? 0)
              return (
                <tr key={p.id} style={{ borderBottom: '1px solid #21262d' }}>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ fontWeight: 600 }}>{p.full_name || p.email}</div>
                    {p.department && <div style={{ fontSize: '12px', color: '#8b949e' }}>{p.department}</div>}
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: '11px', color: p.role === 'admin' ? '#f85149' : p.role === 'manager' ? '#d29922' : '#8b949e', textTransform: 'capitalize', fontWeight: 600 }}>{p.role}</span>
                  </td>
                  <td style={{ padding: '12px 16px', color: vacRem > 5 ? '#238636' : '#d29922' }}>{vacRem}d left</td>
                  <td style={{ padding: '12px 16px', color: sickRem > 3 ? '#238636' : '#d29922' }}>{sickRem}d left</td>
                  <td style={{ padding: '12px 16px', color: personalRem > 0 ? '#238636' : '#8b949e' }}>{personalRem}d left</td>
                  <td style={{ padding: '12px 16px' }}>
                    {pCount > 0 ? (
                      <span style={{ backgroundColor: '#2d2200', color: '#d29922', fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '12px' }}>{pCount} pending</span>
                    ) : (
                      <span style={{ color: '#8b949e', fontSize: '12px' }}>—</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
