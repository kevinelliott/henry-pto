import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

export async function GET(req: NextRequest) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
  const authHeader = req.headers.get('authorization')
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}` && process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    // Get pending requests older than 24h
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    const { data: pending } = await supabase
      .from('leave_requests')
      .select('*, profiles!employee_id(full_name, email)')
      .eq('status', 'pending')
      .lt('created_at', yesterday)

    console.log(`Cron: ${(pending || []).length} stale pending requests found`)

    // In production: send email to managers via Resend
    // const resend = new Resend(process.env.RESEND_API_KEY!)
    // await resend.emails.send({ ... })

    return NextResponse.json({
      ok: true,
      reminded: (pending || []).length,
      timestamp: new Date().toISOString(),
    })
  } catch (err) {
    console.error('Cron error:', err)
    return NextResponse.json({ error: 'Cron failed' }, { status: 500 })
  }
}
