import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(req: NextRequest) {
  const auth = (req.headers.get('authorization') || '').replace('Bearer ', '').trim()
  if (!auth) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const [{ count: total }, { count: pending }, { count: approved }, { count: denied }, { count: employees }] = await Promise.all([
    supabase.from('leave_requests').select('*', { count: 'exact', head: true }),
    supabase.from('leave_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
    supabase.from('leave_requests').select('*', { count: 'exact', head: true }).eq('status', 'approved'),
    supabase.from('leave_requests').select('*', { count: 'exact', head: true }).eq('status', 'denied'),
    supabase.from('profiles').select('*', { count: 'exact', head: true }),
  ])

  return NextResponse.json({
    stats: {
      total_requests: total || 0,
      pending: pending || 0,
      approved: approved || 0,
      denied: denied || 0,
      total_employees: employees || 0,
    }
  })
}
