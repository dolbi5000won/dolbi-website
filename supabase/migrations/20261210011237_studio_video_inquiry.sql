begin;

alter table public.inquiries
  add column production_type text,
  add column budget text,
  add column due_date date,
  add column reference_url text,
  alter column phone drop not null,
  drop constraint inquiries_inquiry_type_check,
  add constraint inquiries_inquiry_type_check check (
    inquiry_type in ('enterprise_automation', 'development', 'education', 'general', 'video_production')
  ),
  add constraint inquiries_video_fields_check check (
    (
      inquiry_type = 'video_production'
      and production_type is not null
      and production_type in ('long-form', 'shorts', 'reels', 'commercial', 'corporate', 'other')
      and (budget is null or budget in ('under-50', '50-to-100', '100-to-300', '300-plus', 'discuss'))
      and (reference_url is null or char_length(reference_url) <= 2048)
    )
    or (
      inquiry_type <> 'video_production'
      and phone is not null
      and production_type is null and budget is null and due_date is null and reference_url is null
    )
  );

-- Serialize video inquiries for the same normalized email across server instances.
create function public.prevent_duplicate_studio_inquiry()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(910973, pg_catalog.hashtext(new.email));
  if exists (
    select 1 from public.inquiries
    where email = new.email
      and inquiry_type = 'video_production'
      and created_at >= pg_catalog.now() - interval '10 minutes'
  ) then
    raise unique_violation using message = 'duplicate_video_inquiry';
  end if;
  return new;
end;
$$;

revoke execute on function public.prevent_duplicate_studio_inquiry() from public, anon, authenticated;
grant execute on function public.prevent_duplicate_studio_inquiry() to service_role;

create trigger prevent_duplicate_studio_inquiry
before insert on public.inquiries
for each row when (new.inquiry_type = 'video_production')
execute function public.prevent_duplicate_studio_inquiry();

commit;
