create table public.newsletter_subscriptions (
  email text primary key check (length(email) between 3 and 254 and email = lower(btrim(email))),
  status text not null check (status in ('pending', 'active')),
  confirmation_hash text unique check (length(confirmation_hash) = 64),
  unsubscribe_hash text unique check (length(unsubscribe_hash) = 64),
  requested_at timestamptz not null default now(),
  confirmed_at timestamptz,
  consent_version text not null default 'newsletter-2026-12',
  check ((status = 'pending' and confirmation_hash is not null and unsubscribe_hash is null and confirmed_at is null)
      or (status = 'active' and confirmation_hash is null and unsubscribe_hash is not null and confirmed_at is not null))
);
alter table public.newsletter_subscriptions enable row level security;
revoke all on public.newsletter_subscriptions from public, anon, authenticated;
grant select, insert, update, delete on public.newsletter_subscriptions to service_role;

create table public.newsletter_send_budget (
  bucket timestamptz primary key,
  attempts integer not null check (attempts between 1 and 60)
);
alter table public.newsletter_send_budget enable row level security;
revoke all on public.newsletter_send_budget from public, anon, authenticated;
grant select, insert, update, delete on public.newsletter_send_budget to service_role;

create function public.newsletter_reserve_signup(p_email text, p_hash text)
returns text language plpgsql security invoker set search_path = '' as $$
declare
  current_hour timestamptz := date_trunc('hour', now());
  used integer;
begin
  perform pg_advisory_xact_lock(hashtext('lll_newsletter_signup'));
  if exists (
    select 1 from public.newsletter_subscriptions
    where email = p_email and (status = 'active' or requested_at > now() - interval '30 minutes')
  ) then return 'already'; end if;

  insert into public.newsletter_send_budget(bucket, attempts) values (current_hour, 1)
  on conflict (bucket) do update set attempts = public.newsletter_send_budget.attempts + 1
  where public.newsletter_send_budget.attempts < 60
  returning attempts into used;
  if used is null then return 'throttled'; end if;

  delete from public.newsletter_send_budget where bucket < now() - interval '2 days';
  delete from public.newsletter_subscriptions
    where status = 'pending' and requested_at < now() - interval '7 days';

  insert into public.newsletter_subscriptions(email, status, confirmation_hash)
  values (p_email, 'pending', p_hash)
  on conflict (email) do update set confirmation_hash = excluded.confirmation_hash,
    requested_at = excluded.requested_at
  where public.newsletter_subscriptions.status = 'pending';
  if not found then return 'already'; end if;
  return 'reserved';
end;
$$;
revoke all on function public.newsletter_reserve_signup(text, text) from public, anon, authenticated;
grant execute on function public.newsletter_reserve_signup(text, text) to service_role;

create function public.newsletter_apply_action(p_action text, p_hash text, p_unsubscribe_hash text)
returns boolean language plpgsql security invoker set search_path = '' as $$
declare
  affected integer;
begin
  if p_action = 'confirmar' then
    update public.newsletter_subscriptions set status = 'active', confirmation_hash = null,
      unsubscribe_hash = p_unsubscribe_hash, confirmed_at = now()
    where status = 'pending' and confirmation_hash = p_hash and requested_at > now() - interval '24 hours';
  elsif p_action = 'baja' then
    delete from public.newsletter_subscriptions where status = 'active' and unsubscribe_hash = p_hash;
  else
    return false;
  end if;
  get diagnostics affected = row_count;
  return affected = 1;
end;
$$;
revoke all on function public.newsletter_apply_action(text, text, text) from public, anon, authenticated;
grant execute on function public.newsletter_apply_action(text, text, text) to service_role;
