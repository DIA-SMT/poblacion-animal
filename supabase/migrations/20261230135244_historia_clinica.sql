-- Historia clínica veterinaria: profesionales, pacientes, atenciones y correcciones.
-- Solo un profesional activo puede leer o cargar. Nada se modifica ni se borra desde la aplicación.

create schema if not exists privado;
revoke all on schema privado from public;
grant usage on schema privado to authenticated;

-- Profesionales ---------------------------------------------------------------

create table public.profesionales (
  id uuid primary key references auth.users (id) on delete restrict,
  nombre text not null check (btrim(nombre) <> ''),
  activo boolean not null default false,
  creado_en timestamptz not null default now()
);
comment on table public.profesionales is
  'Un registro por usuario. Se crea inactivo y se activa desde el panel de Supabase.';

create function privado.es_profesional_activo() returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profesionales where id = (select auth.uid()) and activo
  );
$$;
revoke all on function privado.es_profesional_activo() from public;
grant execute on function privado.es_profesional_activo() to authenticated;

-- Al crear un usuario se crea su profesional, sin acceso hasta que alguien lo active.
create function privado.crear_profesional() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profesionales (id, nombre)
  values (new.id, coalesce(nullif(btrim(new.raw_user_meta_data ->> 'nombre'), ''), new.email, 'Sin nombre'));
  return new;
end;
$$;
revoke all on function privado.crear_profesional() from public;

create trigger crear_profesional after insert on auth.users
for each row execute function privado.crear_profesional();

-- Pacientes -------------------------------------------------------------------

create table public.pacientes (
  id uuid primary key default gen_random_uuid(),
  nombre text not null check (btrim(nombre) <> ''),
  especie text not null check (especie in ('Perro', 'Gato', 'Otra')),
  sexo text not null check (sexo in ('Macho', 'Hembra', 'Sin determinar')),
  castrado text not null check (castrado in ('Sí', 'No', 'No se sabe')),
  situacion text not null check (situacion in ('Con responsable', 'Comunitario', 'Sin responsable')),
  raza text,
  edad text,
  senas text,
  microchip text,
  alertas text,
  responsable_nombre text,
  responsable_telefono text,
  responsable_dni text,
  responsable_domicilio text,
  creado_por uuid not null default auth.uid() references public.profesionales (id),
  creado_en timestamptz not null default now(),
  constraint responsable_completo check (
    situacion <> 'Con responsable'
    or (coalesce(btrim(responsable_nombre), '') <> '' and coalesce(btrim(responsable_telefono), '') <> '')
  )
);
create index pacientes_creado_por on public.pacientes (creado_por);

-- Atenciones ------------------------------------------------------------------

create table public.atenciones (
  id uuid primary key default gen_random_uuid(),
  paciente_id uuid not null references public.pacientes (id) on delete restrict,
  profesional_id uuid not null default auth.uid() references public.profesionales (id),
  fecha timestamptz not null default now(),
  tipo text not null check (tipo in ('Consulta', 'Cirugía', 'Control')),
  motivo text not null check (btrim(motivo) <> ''),
  antecedentes text,
  peso_kg numeric(6, 2) check (peso_kg > 0),
  temperatura_c numeric(4, 1) check (temperatura_c > 0),
  frecuencia_cardiaca integer check (frecuencia_cardiaca > 0),
  frecuencia_respiratoria integer check (frecuencia_respiratoria > 0),
  hallazgos text,
  diagnostico text not null check (btrim(diagnostico) <> ''),
  certeza text not null check (certeza in ('Presuntivo', 'Confirmado')),
  estudios text,
  procedimiento text,
  anestesia text,
  complicaciones text,
  tratamiento text not null check (btrim(tratamiento) <> ''),
  medicacion text,
  proximos_pasos text not null check (btrim(proximos_pasos) <> ''),
  proximo_control date,
  estado text not null check (estado in ('En tratamiento', 'Internado', 'Derivado', 'De alta')),
  constraint cirugia_con_procedimiento check (
    tipo <> 'Cirugía' or coalesce(btrim(procedimiento), '') <> ''
  )
);
create index atenciones_paciente_fecha on public.atenciones (paciente_id, fecha desc);
create index atenciones_profesional on public.atenciones (profesional_id);

-- Correcciones ----------------------------------------------------------------

create table public.correcciones (
  id uuid primary key default gen_random_uuid(),
  atencion_id uuid not null references public.atenciones (id) on delete restrict,
  profesional_id uuid not null default auth.uid() references public.profesionales (id),
  fecha timestamptz not null default now(),
  texto text not null check (btrim(texto) <> '')
);
comment on table public.correcciones is
  'Texto que se suma a una atención ya guardada. La atención original no se modifica.';
create index correcciones_atencion on public.correcciones (atencion_id);
create index correcciones_profesional on public.correcciones (profesional_id);

-- Permisos --------------------------------------------------------------------

alter table public.profesionales enable row level security;
alter table public.pacientes enable row level security;
alter table public.atenciones enable row level security;
alter table public.correcciones enable row level security;

revoke all on public.profesionales, public.pacientes, public.atenciones, public.correcciones
from anon, authenticated;

grant select on public.profesionales, public.pacientes, public.atenciones, public.correcciones
to authenticated;

-- El autor y la fecha no están en estas listas: los completa la base y nadie puede falsearlos.
grant insert (
  nombre, especie, sexo, castrado, situacion, raza, edad, senas, microchip, alertas,
  responsable_nombre, responsable_telefono, responsable_dni, responsable_domicilio
) on public.pacientes to authenticated;
grant insert (
  paciente_id, tipo, motivo, antecedentes, peso_kg, temperatura_c, frecuencia_cardiaca,
  frecuencia_respiratoria, hallazgos, diagnostico, certeza, estudios, procedimiento, anestesia,
  complicaciones, tratamiento, medicacion, proximos_pasos, proximo_control, estado
) on public.atenciones to authenticated;
grant insert (atencion_id, texto) on public.correcciones to authenticated;

create policy "Un profesional activo ve a los profesionales" on public.profesionales
for select to authenticated using ((select privado.es_profesional_activo()));

create policy "Un profesional activo ve los pacientes" on public.pacientes
for select to authenticated using ((select privado.es_profesional_activo()));
create policy "Un profesional activo carga pacientes" on public.pacientes
for insert to authenticated
with check ((select privado.es_profesional_activo()) and creado_por = (select auth.uid()));

create policy "Un profesional activo ve las atenciones" on public.atenciones
for select to authenticated using ((select privado.es_profesional_activo()));
create policy "Un profesional activo carga atenciones" on public.atenciones
for insert to authenticated
with check ((select privado.es_profesional_activo()) and profesional_id = (select auth.uid()));

create policy "Un profesional activo ve las correcciones" on public.correcciones
for select to authenticated using ((select privado.es_profesional_activo()));
create policy "Un profesional activo carga correcciones" on public.correcciones
for insert to authenticated
with check ((select privado.es_profesional_activo()) and profesional_id = (select auth.uid()));
