import Link from 'next/link'

export default function Docs() {
  return (
    <div style={{ backgroundColor: '#0d1117', color: '#e6edf3', minHeight: '100vh' }}>
      <nav style={{ borderBottom: '1px solid #30363d', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: '#e6edf3' }}>
          <span>🏖️</span><span style={{ fontWeight: 700 }}>henry-pto</span>
        </Link>
        <Link href="/dashboard" style={{ backgroundColor: '#238636', color: '#fff', padding: '6px 16px', borderRadius: '6px', textDecoration: 'none', fontSize: '14px', fontWeight: 600 }}>Dashboard →</Link>
      </nav>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '60px 32px 80px', display: 'grid', gridTemplateColumns: '200px 1fr', gap: '48px' }}>
        {/* Sidebar */}
        <div>
          <div style={{ fontSize: '11px', color: '#8b949e', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '12px' }}>GETTING STARTED</div>
          {['Overview', 'Authentication', 'Rate Limits'].map(s => (
            <div key={s} style={{ fontSize: '14px', color: '#8b949e', padding: '6px 0', cursor: 'pointer' }}>{s}</div>
          ))}
          <div style={{ fontSize: '11px', color: '#8b949e', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '12px', marginTop: '24px' }}>REST API v1</div>
          {['GET /requests', 'POST /requests', 'PATCH /requests/:id', 'GET /balances', 'GET /stats'].map(s => (
            <div key={s} style={{ fontSize: '13px', color: '#8b949e', padding: '5px 0', cursor: 'pointer', fontFamily: 'monospace' }}>{s}</div>
          ))}
          <div style={{ fontSize: '11px', color: '#8b949e', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '12px', marginTop: '24px' }}>MCP TOOLS</div>
          {['list_requests', 'create_request', 'approve_request', 'get_balances', 'get_stats'].map(s => (
            <div key={s} style={{ fontSize: '13px', color: '#8b949e', padding: '5px 0', cursor: 'pointer', fontFamily: 'monospace' }}>{s}</div>
          ))}
          <div style={{ fontSize: '11px', color: '#8b949e', fontWeight: 700, letterSpacing: '0.1em', marginBottom: '12px', marginTop: '24px' }}>DATABASE</div>
          {['Schema', 'RLS Policies'].map(s => (
            <div key={s} style={{ fontSize: '14px', color: '#8b949e', padding: '6px 0', cursor: 'pointer' }}>{s}</div>
          ))}
        </div>

        {/* Content */}
        <div>
          <h1 style={{ fontSize: '36px', fontWeight: 800, marginBottom: '8px' }}>Documentation</h1>
          <p style={{ color: '#8b949e', fontSize: '16px', marginBottom: '48px' }}>henry-pto REST API v1 + MCP tools reference</p>

          {/* Auth section */}
          <Section title="Authentication">
            <p style={{ color: '#8b949e', fontSize: '14px', lineHeight: 1.7 }}>
              All API requests require a Bearer token in the Authorization header. Get your API key from <code style={{ backgroundColor: '#161b22', padding: '2px 6px', borderRadius: '4px', fontSize: '13px' }}>Dashboard → Settings → API Key</code>.
            </p>
            <CodeBlock>{`Authorization: Bearer YOUR_API_KEY`}</CodeBlock>
          </Section>

          {/* REST API */}
          <Section title="REST API v1">
            <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '24px' }}>Base URL: <code style={{ backgroundColor: '#161b22', padding: '2px 6px', borderRadius: '4px' }}>https://henry-pto.vercel.app/api/v1</code></p>

            <Endpoint method="GET" path="/requests" desc="List leave requests for the authenticated user (or all requests for admins/managers).">
              {`curl https://henry-pto.vercel.app/api/v1/requests \\
  -H "Authorization: Bearer YOUR_API_KEY"

// Response
{
  "requests": [
    {
      "id": "uuid",
      "type": "vacation",
      "start_date": "2026-03-10",
      "end_date": "2026-03-14",
      "days_requested": 5,
      "status": "pending",
      "note": "Spring break",
      "created_at": "2026-02-24T10:00:00Z"
    }
  ]
}`}
            </Endpoint>

            <Endpoint method="POST" path="/requests" desc="Create a new leave request.">
              {`curl -X POST https://henry-pto.vercel.app/api/v1/requests \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "type": "vacation",
    "start_date": "2026-03-10",
    "end_date": "2026-03-14",
    "note": "Spring break vacation"
  }'`}
            </Endpoint>

            <Endpoint method="PATCH" path="/requests/:id" desc="Approve or deny a request. Manager/admin only.">
              {`curl -X PATCH https://henry-pto.vercel.app/api/v1/requests/UUID \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "status": "approved",
    "reviewer_note": "Approved. Have a great trip!"
  }'`}
            </Endpoint>

            <Endpoint method="GET" path="/balances" desc="Get leave balances for the current user or team.">
              {`curl "https://henry-pto.vercel.app/api/v1/balances?year=2026" \\
  -H "Authorization: Bearer YOUR_API_KEY"

// Response
{
  "balances": {
    "vacation": { "used": 3, "total": 15, "remaining": 12 },
    "sick": { "used": 1, "total": 10, "remaining": 9 },
    "personal": { "used": 0, "total": 3, "remaining": 3 }
  }
}`}
            </Endpoint>

            <Endpoint method="GET" path="/stats" desc="Team leave statistics.">
              {`curl https://henry-pto.vercel.app/api/v1/stats \\
  -H "Authorization: Bearer YOUR_API_KEY"

// Response
{
  "stats": {
    "pending_requests": 3,
    "approved_this_month": 8,
    "team_size": 10,
    "on_leave_today": 2
  }
}`}
            </Endpoint>
          </Section>

          {/* MCP */}
          <Section title="MCP Endpoint">
            <p style={{ color: '#8b949e', fontSize: '14px', marginBottom: '16px' }}>
              The MCP endpoint at <code style={{ backgroundColor: '#161b22', padding: '2px 6px', borderRadius: '4px' }}>POST /api/mcp</code> exposes 5 tools for AI agent integrations.
            </p>
            <CodeBlock>{`// MCP client config
{
  "mcpServers": {
    "henry-pto": {
      "url": "https://henry-pto.vercel.app/api/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_API_KEY"
      }
    }
  }
}`}</CodeBlock>

            <div style={{ marginTop: '24px' }}>
              {[
                { name: 'list_requests', desc: 'List leave requests with optional status filter', params: '{ status?: "pending" | "approved" | "denied" }' },
                { name: 'create_request', desc: 'Submit a new leave request', params: '{ type, start_date, end_date, note? }' },
                { name: 'approve_request', desc: 'Approve or deny a pending request', params: '{ id, status: "approved" | "denied", note? }' },
                { name: 'get_balances', desc: 'Get leave balances for a user', params: '{ user_id?, year? }' },
                { name: 'get_stats', desc: 'Get team-level leave statistics', params: '{}' },
              ].map((tool) => (
                <div key={tool.name} style={{ backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '8px', padding: '16px', marginBottom: '12px' }}>
                  <div style={{ fontFamily: 'monospace', color: '#2ea043', fontWeight: 700, marginBottom: '4px' }}>{tool.name}</div>
                  <div style={{ fontSize: '13px', color: '#8b949e', marginBottom: '8px' }}>{tool.desc}</div>
                  <code style={{ fontSize: '12px', color: '#e6edf3', fontFamily: 'monospace' }}>{tool.params}</code>
                </div>
              ))}
            </div>
          </Section>

          {/* DB Schema */}
          <Section title="Database Schema">
            <CodeBlock>{`-- profiles
create table profiles (
  id uuid references auth.users primary key,
  email text,
  full_name text,
  role text default 'employee',
  department text,
  hire_date date,
  tier text default 'free',
  stripe_customer_id text,
  created_at timestamptz default now()
);

-- leave_policies
create table leave_policies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references profiles(id),
  vacation_days int default 15,
  sick_days int default 10,
  personal_days int default 3,
  fiscal_year_start int default 1,
  created_at timestamptz default now()
);

-- leave_requests
create table leave_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  type text,
  start_date date,
  end_date date,
  days_requested numeric,
  status text default 'pending',
  note text,
  reviewed_by uuid references profiles(id),
  reviewer_note text,
  reviewed_at timestamptz,
  created_at timestamptz default now()
);

-- leave_balances
create table leave_balances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles(id),
  year int,
  vacation_used numeric default 0,
  sick_used numeric default 0,
  personal_used numeric default 0,
  created_at timestamptz default now(),
  unique(user_id, year)
);`}</CodeBlock>
          </Section>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: '48px' }}>
      <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #30363d' }}>{title}</h2>
      {children}
    </div>
  )
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre style={{
      backgroundColor: '#161b22',
      border: '1px solid #30363d',
      borderRadius: '8px',
      padding: '16px',
      fontSize: '12px',
      fontFamily: 'monospace',
      color: '#e6edf3',
      overflowX: 'auto',
      marginTop: '12px',
    }}><code>{children}</code></pre>
  )
}

function Endpoint({ method, path, desc, children }: { method: string; path: string; desc: string; children: string }) {
  const methodColor = method === 'GET' ? '#1f6feb' : method === 'POST' ? '#238636' : '#d29922'
  return (
    <div style={{ marginBottom: '32px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        <span style={{ backgroundColor: methodColor, color: '#fff', fontSize: '11px', fontWeight: 700, padding: '2px 8px', borderRadius: '4px', fontFamily: 'monospace' }}>{method}</span>
        <code style={{ fontSize: '14px', fontFamily: 'monospace', color: '#e6edf3' }}>{path}</code>
      </div>
      <p style={{ fontSize: '13px', color: '#8b949e', marginBottom: '8px' }}>{desc}</p>
      <CodeBlock>{children}</CodeBlock>
    </div>
  )
}
