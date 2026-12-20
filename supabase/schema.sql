-- OUR LITTLE WORLD: initial Supabase schema
-- Run in a dedicated Supabase project. Disable email confirmation in Auth settings.
-- Frontend maps usernames to internal synthetic addresses; users never enter email.
create table if not exists public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 username text not null unique,
 created_at timestamptz not null default now(),
 constraint username_format check (username ~ '^[a-z0-9_]{3,24}$')
);
create table if not exists public.couple_sites (
 id uuid primary key default gen_random_uuid(),
 owner_id uuid not null unique references auth.users(id) on delete cascade,
 site_title text not null default 'Our little world',
 site_slug text unique,
 content jsonb not null default '{}'::jsonb,
 is_paid boolean not null default false,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;
alter table public.couple_sites enable row level security;
create policy "Read own profile" on public.profiles for select to authenticated using ((select auth.uid())=id);
create policy "Update own profile" on public.profiles for update to authenticated using ((select auth.uid())=id) with check ((select auth.uid())=id);
create policy "Read own site" on public.couple_sites for select to authenticated using ((select auth.uid())=owner_id);
create policy "Create own site" on public.couple_sites for insert to authenticated with check ((select auth.uid())=owner_id);
create policy "Update own unpaid site" on public.couple_sites for update to authenticated using ((select auth.uid())=owner_id and is_paid=false) with check ((select auth.uid())=owner_id and is_paid=false);
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path='' as $$
declare chosen_username text;
begin
 chosen_username:=lower(coalesce(new.raw_user_meta_data->>'username',''));
 if chosen_username !~ '^[a-z0-9_]{3,24}$' then raise exception 'Invalid username'; end if;
 insert into public.profiles(id,username) values(new.id,chosen_username);
 insert into public.couple_sites(owner_id,site_slug) values(new.id,'u-'||replace(new.id::text,'-',''));
 return new;
end; $$;
drop trigger if exists on_auth_user_created_ourlittleworld on auth.users;
create trigger on_auth_user_created_ourlittleworld after insert on auth.users for each row execute function public.handle_new_user();
grant select,update on public.profiles to authenticated;
grant select,insert,update on public.couple_sites to authenticated;
-- No client policy grants is_paid=true. A trusted payment webhook will do that later.
