'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export default function RequestPage() {
  const [type, setType] = useState('vacation')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()
  const supabase = createClient()

  function countBusinessDays(start: string, end: string): number {
    let count = 0
    const cur = new Date(start)
    const last = new Date(end)
    while (cur <= last) {
      const day = cur.getDay()
      if (day !== 0 && day !== 6) count++
      cur.setDate(cur.getDate() + 1)
    }
    return count
  }

  const daysRequested = startDate && endDate ? countBusinessDays(startDate, endDate) : 0

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!startDate || !endDate) { setError('Please select start and end dates'); return }
    if (new Date(startDate) > new Date(endDate)) { setError('Start date must be before end date'); return }
    setLoading(true)
    setError('')

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) { router.push('/login'); return }

    const { error } = await supabase.from('leave_requests').insert({
      user_id: user.id,
      type,
      start_date: startDate,
      end_date: endDate,
      days_requested: daysRequested,
      note: note.trim() || null,
      status: 'pending',
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard/requests?submitted=1')
    }
  }

  return (
    <div style={{ maxWidth: '540px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '8px' }}>Request Time Off</h1>
      <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '32px' }}>Submit a leave request. Your manager will be notified.</p>

      <form onSubmit={handleSubmit}>
        {error && (
          <div style={{ backgroundColor: '#2d1b1b', border: '1px solid #f85149', borderRadius: '6px', padding: '10px 14px', fontSize: '13px', color: '#f85149', marginBottom: '20px' }}>
            {error}
          </div>
        )}

        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '10px', padding: '24px' }}>
          {/* Leave type */}
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '10px' }}>Leave Type</label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {[
                { value: 'vacation', label: '🏖️ Vacation' },
                { value: 'sick', label: '🤒 Sick' },
                { value: 'personal', label: '🧘 Personal' },
              ].map((t) => (
                <button
                  key={t.value}
                  type="button"
                  onClick={() => setType(t.value)}
                  style={{
                    flex: 1, padding: '10px', borderRadius: '6px', fontSize: '13px', fontWeight: 600,
                    cursor: 'pointer', border: `2px solid ${type === t.value ? '#238636' : '#30363d'}`,
                    backgroundColor: type === t.value ? '#0d1b0d' : '#21262d',
                    color: type === t.value ? '#2ea043' : '#8b949e',
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Dates */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Start Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
                style={{ width: '100%', backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '6px', padding: '8px 12px', fontSize: '14px', color: '#e6edf3', boxSizing: 'border-box' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>End Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
                min={startDate}
                style={{ width: '100%', backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '6px', padding: '8px 12px', fontSize: '14px', color: '#e6edf3', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {daysRequested > 0 && (
            <div style={{ backgroundColor: '#0d1b0d', border: '1px solid #238636', borderRadius: '6px', padding: '10px 14px', fontSize: '13px', color: '#2ea043', marginBottom: '20px' }}>
              {daysRequested} business day{daysRequested !== 1 ? 's' : ''} requested
            </div>
          )}

          {/* Note */}
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Note <span style={{ color: '#8b949e', fontWeight: 400 }}>(optional)</span></label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder="Any additional context for your manager..."
              style={{ width: '100%', backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '6px', padding: '8px 12px', fontSize: '14px', color: '#e6edf3', boxSizing: 'border-box', resize: 'vertical' }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{ width: '100%', backgroundColor: '#238636', color: '#fff', border: 'none', borderRadius: '6px', padding: '12px', fontSize: '15px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer' }}
          >
            {loading ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
      </form>
    </div>
  )
}
