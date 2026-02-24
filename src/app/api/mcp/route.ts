import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'

const tools = [
  {
    name: 'list_requests',
    description: 'List leave requests, optionally filtered by status or employee',
    inputSchema: {
      type: 'object',
      properties: {
        status: { type: 'string', enum: ['pending', 'approved', 'denied'], description: 'Filter by status' },
        employee_id: { type: 'string', description: 'Filter by employee UUID' },
      },
    },
  },
  {
    name: 'approve_request',
    description: 'Approve or deny a leave request by ID',
    inputSchema: {
      type: 'object',
      properties: {
        request_id: { type: 'string', description: 'Leave request UUID' },
        status: { type: 'string', enum: ['approved', 'denied'] },
      },
      required: ['request_id', 'status'],
    },
  },
  {
    name: 'get_balances',
    description: 'Get leave balances for an employee',
    inputSchema: {
      type: 'object',
      properties: {
        employee_id: { type: 'string', description: 'Employee UUID' },
        year: { type: 'number', description: 'Year (defaults to current year)' },
      },
      required: ['employee_id'],
    },
  },
  {
    name: 'add_employee',
    description: 'Add a new employee to the team',
    inputSchema: {
      type: 'object',
      properties: {
        full_name: { type: 'string' },
        email: { type: 'string' },
        role: { type: 'string', enum: ['employee', 'manager', 'admin'], default: 'employee' },
      },
      required: ['full_name', 'email'],
    },
  },
  {
    name: 'get_stats',
    description: 'Get company-wide leave statistics',
    inputSchema: { type: 'object', properties: {} },
  },
]

async function callTool(supabase: any, name: string, args: Record<string, unknown>) {
  switch (name) {
    case 'list_requests': {
      let query = supabase.from('leave_requests').select('*').order('created_at', { ascending: false })
      if (args.status) query = query.eq('status', args.status as string)
      if (args.employee_id) query = query.eq('employee_id', args.employee_id as string)
      const { data, error } = await query
      if (error) return { error: error.message }
      return { requests: data, count: (data || []).length }
    }
    case 'approve_request': {
      const { data, error } = await supabase.from('leave_requests')
        .update({ status: args.status }).eq('id', args.request_id as string).select().single()
      if (error) return { error: error.message }
      return { request: data, message: `Request ${args.status}` }
    }
    case 'get_balances': {
      const year = (args.year as number) || new Date().getFullYear()
      const { data, error } = await supabase.from('leave_balances')
        .select('*, leave_types(name)').eq('employee_id', args.employee_id as string).eq('year', year)
      if (error) return { error: error.message }
      return { balances: data, year }
    }
    case 'add_employee': {
      const { data, error } = await supabase.from('profiles')
        .insert([{ full_name: args.full_name, email: args.email, role: args.role || 'employee' }]).select().single()
      if (error) return { error: error.message }
      return { employee: data }
    }
    case 'get_stats': {
      const [{ count: total }, { count: pending }, { count: approved }, { count: employees }] = await Promise.all([
        supabase.from('leave_requests').select('*', { count: 'exact', head: true }),
        supabase.from('leave_requests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('leave_requests').select('*', { count: 'exact', head: true }).eq('status', 'approved'),
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
      ])
      return { total_requests: total, pending, approved, total_employees: employees }
    }
    default:
      return { error: `Unknown tool: ${name}` }
  }
}

export async function GET() {
  return NextResponse.json({ tools })
}

export async function POST(req: NextRequest) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
  const body = await req.json()
  const { tool, arguments: args = {} } = body
  if (!tool) return NextResponse.json({ error: 'tool required' }, { status: 400 })
  const result = await callTool(supabase, tool, args as Record<string, unknown>)
  return NextResponse.json({ tool, result })
}
