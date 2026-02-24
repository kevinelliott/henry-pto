import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const isManager = profile?.role === 'manager' || profile?.role === 'admin'

  const navLinks = [
    { href: '/dashboard', label: 'Overview', icon: '📊' },
    { href: '/dashboard/request', label: 'New Request', icon: '➕' },
    { href: '/dashboard/requests', label: 'My Requests', icon: '📋' },
    { href: '/dashboard/team', label: 'Team', icon: '👥' },
    ...(isManager ? [{ href: '/dashboard/approve', label: 'Approvals', icon: '✅' }] : []),
    { href: '/dashboard/settings', label: 'Settings', icon: '⚙️' },
  ]

  return (
    <div style={{ backgroundColor: '#0d1117', color: '#e6edf3', minHeight: '100vh', display: 'flex' }}>
      {/* Sidebar */}
      <div style={{ width: '220px', borderRight: '1px solid #30363d', padding: '20px 0', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#e6edf3', padding: '0 20px', marginBottom: '32px' }}>
          <span>🏖️</span><span style={{ fontWeight: 700 }}>henry-pto</span>
        </Link>
        <nav style={{ flex: 1 }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px',
                padding: '10px 20px', textDecoration: 'none',
                color: '#8b949e', fontSize: '14px',
                borderLeft: '2px solid transparent',
              }}
            >
              <span>{link.icon}</span>
              <span>{link.label}</span>
            </Link>
          ))}
        </nav>
        <div style={{ padding: '16px 20px', borderTop: '1px solid #30363d' }}>
          <div style={{ fontSize: '13px', color: '#8b949e', marginBottom: '4px' }}>{profile?.full_name || user.email}</div>
          <div style={{ fontSize: '11px', color: '#6e7681', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{profile?.role || 'employee'}</div>
          <form action="/api/auth/logout" method="POST" style={{ marginTop: '8px' }}>
            <button type="submit" style={{ fontSize: '12px', color: '#8b949e', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>Sign out</button>
          </form>
        </div>
      </div>
      {/* Main */}
      <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
        {children}
      </div>
    </div>
  )
}
