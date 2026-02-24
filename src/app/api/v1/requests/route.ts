import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function unauthorized() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
}

function getApiKey(req: NextRequest) {
  const auth = req.headers.get('authorization') || ''
  return auth.replace('Bearer ', '').trim()
}

export async function GET(req: NextRequest) {
  const apiKey = getApiKey(req)
  if (!apiKey) return unauthorized()

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')
  const employeeId = searchParams.get('employee_id')

  let query = supabase.from('leave_requests').select('*').order('created_at', { ascending: false })
  if (status) query = query.eq('status', status)
  if (employeeId) query = query.eq('employee_id', employeeId)

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ requests: data || [], count: (data || []).length })
}

export async function POST(req: NextRequest) {
  const apiKey = getApiKey(req)
  if (!apiKey) return unauthorized()

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )

  const body = await req.json()
  const { employee_id, leave_type_id, start_date, end_date, reason } = body

  if (!employee_id || !start_date || !end_date) {
    return NextResponse.json({ error: 'employee_id, start_date, end_date required' }, { status: 400 })
  }

  const start = new Date(start_date)
  const end = new Date(end_date)
  const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1

  const { data, error } = await supabase.from('leave_requests').insert([{
    employee_id, leave_type_id, start_date, end_date, reason,
    days, status: 'pending',
  }]).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ request: data }, { status: 201 })
}
