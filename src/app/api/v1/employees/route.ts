import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

function getApiKey(req: NextRequest) {
  return (req.headers.get('authorization') || '').replace('Bearer ', '').trim()
}

export async function GET(req: NextRequest) {
  if (!getApiKey(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const { data, error } = await supabase.from('profiles').select('*').order('full_name')
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ employees: data || [] })
}

export async function POST(req: NextRequest) {
  if (!getApiKey(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const body = await req.json()
  const { full_name, email, role = 'employee' } = body
  if (!full_name || !email) return NextResponse.json({ error: 'full_name and email required' }, { status: 400 })
  const { data, error } = await supabase.from('profiles').insert([{ full_name, email, role }]).select().single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ employee: data }, { status: 201 })
}
