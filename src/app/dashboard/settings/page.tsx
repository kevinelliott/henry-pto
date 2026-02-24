'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'

export default function Settings() {
  const [profile, setProfile] = useState<Record<string, string>>({})
  const [policy, setPolicy] = useState<Record<string, number>>({ vacation_days: 15, sick_days: 10, personal_days: 3, fiscal_year_start: 1 })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return
      const [{ data: p }, { data: pol }] = await Promise.all([
        supabase.from('profiles').select('*').eq('id', user.id).single(),
        supabase.from('leave_policies').select('*').eq('owner_id', user.id).single(),
      ])
      if (p) setProfile(p)
      if (pol) setPolicy(pol)
      setLoading(false)
    }
    load()
  }, [])

  async function saveProfile() {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('profiles').upsert({ id: user!.id, ...profile })
    setSaved(true)
    setSaving(false)
    setTimeout(() => setSaved(false), 2000)
  }

  async function savePolicy() {
    setSaving(true)
    const { data: { user } } = await supabase.auth.getUser()
    await supabase.from('leave_policies').upsert({ owner_id: user!.id, ...policy })
    setSaved(true)
    setSaving(false)
    setTimeout(() => setSaved(false), 2000)
  }

  if (loading) return <div style={{ color: '#8b949e' }}>Loading...</div>

  return (
    <div style={{ maxWidth: '600px' }}>
      <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '32px' }}>Settings</h1>

      {saved && (
        <div style={{ backgroundColor: '#0d1b0d', border: '1px solid #238636', borderRadius: '6px', padding: '10px 14px', fontSize: '13px', color: '#2ea043', marginBottom: '16px' }}>
          ✓ Saved successfully
        </div>
      )}

      {/* Profile */}
      <Section title="Profile">
        <Field label="Full Name">
          <input
            value={profile.full_name || ''}
            onChange={(e) => setProfile(p => ({ ...p, full_name: e.target.value }))}
            style={inputStyle}
          />
        </Field>
        <Field label="Department">
          <input
            value={profile.department || ''}
            onChange={(e) => setProfile(p => ({ ...p, department: e.target.value }))}
            placeholder="Engineering, Marketing, etc."
            style={inputStyle}
          />
        </Field>
        <button onClick={saveProfile} disabled={saving} style={btnStyle}>
          {saving ? 'Saving...' : 'Save Profile'}
        </button>
      </Section>

      {/* PTO Policy */}
      <Section title="PTO Policy">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          <Field label="Vacation Days / Year">
            <input type="number" value={policy.vacation_days} onChange={(e) => setPolicy(p => ({ ...p, vacation_days: +e.target.value }))} style={inputStyle} />
          </Field>
          <Field label="Sick Days / Year">
            <input type="number" value={policy.sick_days} onChange={(e) => setPolicy(p => ({ ...p, sick_days: +e.target.value }))} style={inputStyle} />
          </Field>
          <Field label="Personal Days / Year">
            <input type="number" value={policy.personal_days} onChange={(e) => setPolicy(p => ({ ...p, personal_days: +e.target.value }))} style={inputStyle} />
          </Field>
          <Field label="Fiscal Year Start Month">
            <select value={policy.fiscal_year_start} onChange={(e) => setPolicy(p => ({ ...p, fiscal_year_start: +e.target.value }))} style={{ ...inputStyle, cursor: 'pointer' }}>
              {['January','February','March','April','May','June','July','August','September','October','November','December'].map((m, i) => (
                <option key={m} value={i + 1}>{m}</option>
              ))}
            </select>
          </Field>
        </div>
        <button onClick={savePolicy} disabled={saving} style={{ ...btnStyle, marginTop: '16px' }}>
          {saving ? 'Saving...' : 'Save Policy'}
        </button>
      </Section>

      {/* API Key */}
      <Section title="API Key">
        <p style={{ fontSize: '13px', color: '#8b949e', marginBottom: '12px' }}>Use this key for REST API and MCP endpoint access.</p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input
            readOnly
            value={`hpto_${profile.id?.slice(0, 16) || 'loading...'}`}
            style={{ ...inputStyle, flex: 1, fontFamily: 'monospace', fontSize: '13px' }}
          />
          <button
            onClick={() => navigator.clipboard.writeText(`hpto_${profile.id?.slice(0, 16) || ''}`)}
            style={{ backgroundColor: '#21262d', border: '1px solid #30363d', color: '#e6edf3', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}
          >
            Copy
          </button>
        </div>
        <p style={{ fontSize: '12px', color: '#8b949e', marginTop: '8px' }}>
          See <a href="/docs" style={{ color: '#2ea043', textDecoration: 'none' }}>docs</a> for API usage.
        </p>
      </Section>

      {/* Subscription */}
      <Section title="Subscription">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#21262d', border: '1px solid #30363d', borderRadius: '8px', padding: '16px' }}>
          <div>
            <div style={{ fontWeight: 600, textTransform: 'capitalize' }}>{profile.tier || 'Free'} Plan</div>
            <div style={{ fontSize: '13px', color: '#8b949e', marginTop: '4px' }}>
              {profile.tier === 'free' || !profile.tier ? 'Up to 5 employees' : profile.tier === 'pro' ? 'Up to 25 employees' : 'Unlimited employees'}
            </div>
          </div>
          <a href="/pricing" style={{ backgroundColor: '#238636', color: '#fff', padding: '8px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '13px', fontWeight: 600 }}>
            Upgrade →
          </a>
        </div>
      </Section>
    </div>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%', backgroundColor: '#0d1117', border: '1px solid #30363d',
  borderRadius: '6px', padding: '8px 12px', fontSize: '14px', color: '#e6edf3',
  boxSizing: 'border-box',
}

const btnStyle: React.CSSProperties = {
  backgroundColor: '#238636', color: '#fff', border: 'none', borderRadius: '6px',
  padding: '8px 20px', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '20px', marginBottom: '20px' }}>
      <h2 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #30363d' }}>{title}</h2>
      {children}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '16px' }}>
      <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>{label}</label>
      {children}
    </div>
  )
}
