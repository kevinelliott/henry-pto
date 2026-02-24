import { NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const auth = request.headers.get('authorization')

  // Vercel cron sends bearer token or allow admin secret
  if (auth !== `Bearer ${process.env.CRON_SECRET}` && searchParams.get('secret') !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const supabase = createAdminClient()
  const year = new Date().getFullYear()

  const { data: profiles } = await supabase.from('profiles').select('id')
  if (!profiles) return NextResponse.json({ ok: false, error: 'No profiles' })

  const upserts = profiles.map((p: { id: string }) => ({
    user_id: p.id,
    year,
    vacation_used: 0,
    sick_used: 0,
    personal_used: 0,
  }))

  const { error } = await supabase.from('leave_balances').upsert(upserts, { onConflict: 'user_id,year', ignoreDuplicates: true })

  return NextResponse.json({ ok: !error, accrued: profiles.length, year, error: error?.message })
}
