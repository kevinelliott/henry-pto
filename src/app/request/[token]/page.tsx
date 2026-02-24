import Link from 'next/link'

export default function RequestPage({ params }: { params: { token: string } }) {
  return (
    <div style={{ backgroundColor: '#0d1117', color: '#e6edf3', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '32px' }}>
      <div style={{ width: '100%', maxWidth: '480px' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ fontSize: '32px', marginBottom: '8px' }}>🏖️</div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, margin: '0 0 8px' }}>Request Time Off</h1>
          <p style={{ color: '#8b949e', fontSize: '14px', margin: 0 }}>
            Submit your leave request — your manager will be notified
          </p>
          <p style={{ color: '#30363d', fontSize: '12px', marginTop: '8px', fontFamily: 'monospace' }}>
            token: {params.token}
          </p>
        </div>

        <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '12px', padding: '28px' }}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '12px', color: '#8b949e', marginBottom: '6px', fontWeight: 600 }}>LEAVE TYPE</label>
            <select style={{ width: '100%', backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '6px', padding: '10px 12px', color: '#e6edf3', fontSize: '14px' }}>
              <option>🌴 Vacation</option>
              <option>🤒 Sick Leave</option>
              <option>👤 Personal Day</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#8b949e', marginBottom: '6px', fontWeight: 600 }}>START DATE</label>
              <input type="date" style={{ width: '100%', backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '6px', padding: '10px 12px', color: '#e6edf3', fontSize: '14px', boxSizing: 'border-box' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', color: '#8b949e', marginBottom: '6px', fontWeight: 600 }}>END DATE</label>
              <input type="date" style={{ width: '100%', backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '6px', padding: '10px 12px', color: '#e6edf3', fontSize: '14px', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', fontSize: '12px', color: '#8b949e', marginBottom: '6px', fontWeight: 600 }}>REASON <span style={{ color: '#30363d' }}>(optional)</span></label>
            <textarea rows={3} placeholder="e.g. Family trip, doctor's appointment..." style={{ width: '100%', backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '6px', padding: '10px 12px', color: '#e6edf3', fontSize: '14px', resize: 'vertical', boxSizing: 'border-box' }} />
          </div>

          <div style={{ backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '6px', padding: '12px', marginBottom: '20px', fontSize: '13px' }}>
            <div style={{ color: '#8b949e', marginBottom: '4px' }}>Your remaining balance:</div>
            <div style={{ display: 'flex', gap: '20px' }}>
              <span>🌴 <strong style={{ color: '#1f6feb' }}>12</strong> vacation days</span>
              <span>🤒 <strong style={{ color: '#f85149' }}>10</strong> sick days</span>
              <span>👤 <strong style={{ color: '#d29922' }}>2</strong> personal days</span>
            </div>
          </div>

          <button style={{ width: '100%', backgroundColor: '#238636', color: '#fff', border: 'none', padding: '12px', borderRadius: '8px', fontSize: '15px', fontWeight: 600, cursor: 'pointer' }}>
            Submit Request
          </button>
        </div>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '13px', color: '#8b949e' }}>
          Powered by <Link href="/" style={{ color: '#238636', textDecoration: 'none' }}>henry-pto</Link>
        </div>
      </div>
    </div>
  )
}
