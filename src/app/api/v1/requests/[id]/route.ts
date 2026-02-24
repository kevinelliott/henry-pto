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

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const user = await getUser(request)
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { id } = await params
  const supabase = await createClient()
  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single()

  if (profile?.role !== 'manager' && profile?.role !== 'admin') {
    return NextResponse.json({ error: 'Manager or admin role required' }, { status: 403 })
  }

  const body = await request.json()
  const { status, reviewer_note } = body

  if (!['approved', 'denied'].includes(status)) {
    return NextResponse.json({ error: 'status must be approved or denied' }, { status: 400 })
  }

  const { data, error } = await supabase.from('leave_requests').update({
    status,
    reviewed_by: user.id,
    reviewer_note: reviewer_note || null,
    reviewed_at: new Date().toISOString(),
  }).eq('id', id).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ request: data })
}
