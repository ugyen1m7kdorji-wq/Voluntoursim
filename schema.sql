-- schema.sql: paste into Supabase > SQL Editor > Run

-- 1. Projects (public to read)
create table projects (
  id bigint generated always as identity primary key,
  title text not null,
  dzongkhag text not null,
  category text not null,
  dates text,
  skills text,
  spots int default 0
);

-- 2. Volunteer sign-ups (private)
create table registrations (
  id bigint generated always as identity primary key,
  full_name text not null,
  phone text not null,
  email text not null,
  home_dzongkhag text not null,
  project_id bigint references projects(id),
  available_dates text,
  skills text,
  emergency_contact text not null,
  created_at timestamptz default now()
);

-- 3. Host requests (private)
create table host_inquiries (
  id bigint generated always as identity primary key,
  group_name text not null,
  location text not null,
  contact text not null,
  message text not null,
  created_at timestamptz default now()
);

-- Turn on Row Level Security: nothing is allowed unless a policy says so
alter table projects enable row level security;
alter table registrations enable row level security;
alter table host_inquiries enable row level security;

-- Anyone may view projects
create policy "Public can view projects" on projects for select using (true);
-- Anyone may submit forms, but nobody can read them back with the public key.
-- You read them as admin in the Supabase dashboard.
create policy "Public can register" on registrations for insert with check (true);
create policy "Public can send host requests" on host_inquiries for insert with check (true);

-- Sample projects
insert into projects (title,dzongkhag,category,dates,skills,spots) values
('Paro Terrace Farming Support','Paro','Farming','10-17 Apr','Farm work, stamina',8),
('Punakha River Clean-Up','Punakha','Environment','3-5 May','Teamwork, waste sorting',15),
('Trashigang Rural Tech Literacy','Trashigang','Education','1-14 Jun','Teaching, basic IT',5),
('Bumthang Heritage Trail Care','Bumthang','Heritage','20-24 Jul','Trail work, history interest',10);
