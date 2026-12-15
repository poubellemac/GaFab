-- ============================================================
-- Gron Gron : stockage des fiches chapitre dans Supabase
-- Projet : bac à sable (hepwtaxbnxnpmancrrxe), décision de Gaël du 15/12/2026
--
-- À coller dans Supabase > SQL Editor > New query, puis « Run ».
-- AVANT de lancer : remplacer CHANGER_MOI (tout en bas) par le code d'équipe.
-- Le script peut être relancé sans risque : il ne supprime aucune donnée.
--
-- Principe de sécurité :
-- - Les tables sont fermées (RLS activé, aucune règle) : la clé publique
--   ne peut ni les lire ni les modifier directement.
-- - Le formulaire passe par 3 fonctions qui vérifient d'abord le code d'équipe.
-- - Aucune fonction ne supprime : chaque modification garde l'ancienne
--   version dans gafab_fiches_historique.
-- ============================================================

create table if not exists public.gafab_fiches (
  id          uuid primary key default gen_random_uuid(),
  numero      integer,
  nom         text,
  auteur      text,
  donnees     jsonb not null,
  cree_le     timestamptz not null default now(),
  modifie_le  timestamptz not null default now()
);

create table if not exists public.gafab_fiches_historique (
  id          bigint generated always as identity primary key,
  fiche_id    uuid not null references public.gafab_fiches(id),
  donnees     jsonb not null,
  auteur      text,
  date_version timestamptz not null
);

create table if not exists public.gafab_config (
  cle    text primary key,
  valeur text not null
);

alter table public.gafab_fiches            enable row level security;
alter table public.gafab_fiches_historique enable row level security;
alter table public.gafab_config            enable row level security;

-- Vérifie le code d'équipe (utilisée seulement par les fonctions ci-dessous)
create or replace function public.gafab_code_ok(p_code text)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from gafab_config where cle = 'code_equipe' and valeur = p_code);
$$;

-- Liste des fiches (sans le contenu complet)
create or replace function public.gafab_lister(p_code text)
returns table (id uuid, numero integer, nom text, auteur text, modifie_le timestamptz)
language plpgsql stable security definer set search_path = public
as $$
begin
  if not gafab_code_ok(p_code) then raise exception 'Code équipe incorrect'; end if;
  return query
    select f.id, f.numero, f.nom, f.auteur, f.modifie_le
    from gafab_fiches f
    order by f.numero nulls last, f.modifie_le desc;
end;
$$;

-- Contenu complet d'une fiche
create or replace function public.gafab_lire(p_code text, p_id uuid)
returns jsonb
language plpgsql stable security definer set search_path = public
as $$
declare r jsonb;
begin
  if not gafab_code_ok(p_code) then raise exception 'Code équipe incorrect'; end if;
  select f.donnees into r from gafab_fiches f where f.id = p_id;
  if r is null then raise exception 'Fiche introuvable'; end if;
  return r;
end;
$$;

-- Crée une fiche (p_id vide) ou met à jour une fiche existante.
-- Renvoie l'identifiant de la fiche.
create or replace function public.gafab_enregistrer(p_code text, p_fiche jsonb, p_auteur text, p_id uuid default null)
returns uuid
language plpgsql security definer set search_path = public
as $$
declare v_id uuid;
begin
  if not gafab_code_ok(p_code) then raise exception 'Code équipe incorrect'; end if;
  if p_fiche is null or jsonb_typeof(p_fiche) <> 'object' then raise exception 'Fiche vide'; end if;
  if pg_column_size(p_fiche) > 200000 then raise exception 'Fiche trop grosse'; end if;

  if p_id is not null and exists (select 1 from gafab_fiches where id = p_id) then
    -- on garde l'ancienne version avant de la remplacer
    insert into gafab_fiches_historique (fiche_id, donnees, auteur, date_version)
      select id, donnees, auteur, modifie_le from gafab_fiches where id = p_id;
    update gafab_fiches set
      numero     = case when (p_fiche #>> '{identite,numero}') ~ '^[0-9]{1,9}$' then (p_fiche #>> '{identite,numero}')::integer end,
      nom        = p_fiche #>> '{identite,nom}',
      auteur     = left(p_auteur, 80),
      donnees    = p_fiche,
      modifie_le = now()
    where id = p_id;
    v_id := p_id;
  else
    insert into gafab_fiches (numero, nom, auteur, donnees)
    values (case when (p_fiche #>> '{identite,numero}') ~ '^[0-9]{1,9}$' then (p_fiche #>> '{identite,numero}')::integer end,
            p_fiche #>> '{identite,nom}', left(p_auteur, 80), p_fiche)
    returning id into v_id;
  end if;
  return v_id;
end;
$$;

-- Droits : la clé publique (rôle anon) n'a accès qu'aux 3 fonctions
revoke all on function public.gafab_code_ok(text) from public, anon, authenticated;
revoke all on function public.gafab_lister(text) from public;
revoke all on function public.gafab_lire(text, uuid) from public;
revoke all on function public.gafab_enregistrer(text, jsonb, text, uuid) from public;
grant execute on function public.gafab_lister(text) to anon, authenticated;
grant execute on function public.gafab_lire(text, uuid) to anon, authenticated;
grant execute on function public.gafab_enregistrer(text, jsonb, text, uuid) to anon, authenticated;

-- Code d'équipe : remplacer CHANGER_MOI avant de lancer (relancer pour le changer)
insert into public.gafab_config (cle, valeur) values ('code_equipe', 'CHANGER_MOI')
on conflict (cle) do update set valeur = excluded.valeur;
