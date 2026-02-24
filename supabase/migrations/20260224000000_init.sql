-- profiles
create table if not exists public.profiles (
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

alter table public.profiles enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where tablename='profiles' and policyname='Users can view all profiles') then
    create policy "Users can view all profiles" on public.profiles for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='profiles' and policyname='Users can update own profile') then
    create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
  end if;
  if not exists (select 1 from pg_policies where tablename='profiles' and policyname='Users can insert own profile') then
    create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
  end if;
end $$;

-- Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- leave_policies
create table if not exists public.leave_policies (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id),
  vacation_days int default 15,
  sick_days int default 10,
  personal_days int default 3,
  fiscal_year_start int default 1,
  created_at timestamptz default now()
);

alter table public.leave_policies enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where tablename='leave_policies' and policyname='Anyone can view policies') then
    create policy "Anyone can view policies" on public.leave_policies for select using (true);
  end if;
  if not exists (select 1 from pg_policies where tablename='leave_policies' and policyname='Admins can manage policies') then
    create policy "Admins can manage policies" on public.leave_policies for all using (
      exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'manager'))
    );
  end if;
end $$;

-- leave_requests
create table if not exists public.leave_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id),
  type text,
  start_date date,
  end_date date,
  days_requested numeric,
  status text default 'pending',
  note text,
  reviewed_by uuid references public.profiles(id),
  reviewer_note text,
  reviewed_at timestamptz,
  created_at timestamptz default now()
);

alter table public.leave_requests enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where tablename='leave_requests' and policyname='Users can view own requests') then
    create policy "Users can view own requests" on public.leave_requests for select using (
      user_id = auth.uid() or
      exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'manager'))
    );
  end if;
  if not exists (select 1 from pg_policies where tablename='leave_requests' and policyname='Users can create own requests') then
    create policy "Users can create own requests" on public.leave_requests for insert with check (user_id = auth.uid());
  end if;
  if not exists (select 1 from pg_policies where tablename='leave_requests' and policyname='Managers can update requests') then
    create policy "Managers can update requests" on public.leave_requests for update using (
      exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'manager'))
    );
  end if;
end $$;

-- leave_balances
create table if not exists public.leave_balances (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id),
  year int,
  vacation_used numeric default 0,
  sick_used numeric default 0,
  personal_used numeric default 0,
  created_at timestamptz default now(),
  unique(user_id, year)
);

alter table public.leave_balances enable row level security;

do $$ begin
  if not exists (select 1 from pg_policies where tablename='leave_balances' and policyname='Users can view own balances') then
    create policy "Users can view own balances" on public.leave_balances for select using (
      user_id = auth.uid() or
      exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'manager'))
    );
  end if;
  if not exists (select 1 from pg_policies where tablename='leave_balances' and policyname='System can manage balances') then
    create policy "System can manage balances" on public.leave_balances for all using (
      exists (select 1 from public.profiles where id = auth.uid() and role in ('admin', 'manager'))
    );
  end if;
end $$;

-- Default policy record
insert into public.leave_policies (vacation_days, sick_days, personal_days, fiscal_year_start)
select 15, 10, 3, 1
where not exists (select 1 from public.leave_policies limit 1);
