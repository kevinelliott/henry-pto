import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const secret = searchParams.get('secret')
  const resource = searchParams.get('resource') || 'stats'

  if (secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  if (resource === 'companies') {
    const { data } = await supabase.from('companies').select('*')
    return NextResponse.json({ companies: data })
  }
  if (resource === 'requests') {
    const { data } = await supabase.from('leave_requests').select('*').order('created_at', { ascending: false }).limit(100)
    return NextResponse.json({ requests: data })
  }

  // stats
  const [{ count: companies }, { count: employees }, { count: requests }, { count: pending }] = await Promise.all([
    supabase.from('companies').select('*', { count: 'exact', head: true }),
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
    supabase.from('leave_requests').select('*', { count: 'exact', head: true }),
    supabase.from('leave_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
  ])

  return NextResponse.json({
    stats: { total_companies: companies, total_employees: employees, total_requests: requests, pending_requests: pending }
  })
}
