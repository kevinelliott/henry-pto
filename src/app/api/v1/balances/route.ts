import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

async function getUser(request: Request) {
  const auth = request.headers.get('authorization')
  if (!auth?.startsWith('Bearer ')) return null
  const token = auth.slice(7)
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser(token)
  return user
}

export async function GET(request: Request) {
  const user = await getUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const year = parseInt(searchParams.get('year') || String(new Date().getFullYear()))
  const userId = searchParams.get('user_id') || user.id

  const supabase = await createClient()
  const [{ data: bal }, { data: policy }] = await Promise.all([
    supabase.from('leave_balances').select('*').eq('user_id', userId).eq('year', year).single(),
    supabase.from('leave_policies').select('*').limit(1).single(),
  ])

  const vacTotal = policy?.vacation_days ?? 15
  const sickTotal = policy?.sick_days ?? 10
  const personalTotal = policy?.personal_days ?? 3

  return NextResponse.json({
    balances: {
      year,
      vacation: { used: bal?.vacation_used ?? 0, total: vacTotal, remaining: vacTotal - (bal?.vacation_used ?? 0) },
      sick: { used: bal?.sick_used ?? 0, total: sickTotal, remaining: sickTotal - (bal?.sick_used ?? 0) },
      personal: { used: bal?.personal_used ?? 0, total: personalTotal, remaining: personalTotal - (bal?.personal_used ?? 0) },
    }
  })
}
