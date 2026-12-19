-- ============================================================
-- Gron Gron : commentaires et bugs des chapitres (fiche chapitre v8)
-- Projet : bac à sable (hepwtaxbnxnpmancrrxe), à lancer APRÈS supabase.sql
--
-- À coller dans Supabase > SQL Editor > New query, puis « Run ».
-- Ce script ajoute seulement une table et 3 fonctions nommées gafab_... :
-- il ne touche à rien d'autre et ne supprime rien. Il peut être relancé.
-- Le code équipe est celui déjà enregistré par supabase.sql.
-- ============================================================

create table if not exists public.gafab_commentaires (
  id          bigint generated always as identity primary key,
  chapitre    integer not null,
  stage       text,                         -- vide = commentaire général du chapitre
  texte       text not null,
  auteur      text,
  etat        text not null default 'a_corriger' check (etat in ('a_corriger', 'corrige')),
  cree_le     timestamptz not null default now(),
  modifie_par text,
  modifie_le  timestamptz
);
create index if not exists gafab_commentaires_chapitre on public.gafab_commentaires (chapitre);
alter table public.gafab_commentaires enable row level security;

-- Commentaires d'un chapitre
create or replace function public.gafab_commentaires_lister(p_code text, p_chapitre integer)
returns table (id bigint, chapitre integer, stage text, texte text, auteur text, etat text,
               cree_le timestamptz, modifie_par text, modifie_le timestamptz)
language plpgsql stable security definer set search_path = public
as $$
begin
  if not gafab_code_ok(p_code) then raise exception 'Code équipe incorrect'; end if;
  return query
    select c.id, c.chapitre, c.stage, c.texte, c.auteur, c.etat, c.cree_le, c.modifie_par, c.modifie_le
    from gafab_commentaires c
    where c.chapitre = p_chapitre
    order by c.cree_le;
end;
$$;

-- Ajouter un commentaire (renvoie son numéro)
create or replace function public.gafab_commenter(p_code text, p_chapitre integer, p_stage text, p_texte text, p_auteur text)
returns bigint
language plpgsql security definer set search_path = public
as $$
declare v_id bigint;
begin
  if not gafab_code_ok(p_code) then raise exception 'Code équipe incorrect'; end if;
  if p_chapitre is null then raise exception 'Numéro de chapitre manquant'; end if;
  if coalesce(trim(p_texte), '') = '' then raise exception 'Commentaire vide'; end if;
  insert into gafab_commentaires (chapitre, stage, texte, auteur)
  values (p_chapitre, nullif(left(trim(p_stage), 120), ''), left(p_texte, 4000), left(p_auteur, 80))
  returning id into v_id;
  return v_id;
end;
$$;

-- Marquer « corrigé » ou « à corriger » (jamais de suppression)
create or replace function public.gafab_commentaire_etat(p_code text, p_id bigint, p_etat text, p_auteur text)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if not gafab_code_ok(p_code) then raise exception 'Code équipe incorrect'; end if;
  if p_etat not in ('a_corriger', 'corrige') then raise exception 'État inconnu'; end if;
  update gafab_commentaires set etat = p_etat, modifie_par = left(p_auteur, 80), modifie_le = now() where id = p_id;
  if not found then raise exception 'Commentaire introuvable'; end if;
end;
$$;

-- Droits : la clé publique (rôle anon) n'a accès qu'aux 3 fonctions
revoke all on function public.gafab_commentaires_lister(text, integer) from public;
revoke all on function public.gafab_commenter(text, integer, text, text, text) from public;
revoke all on function public.gafab_commentaire_etat(text, bigint, text, text) from public;
grant execute on function public.gafab_commentaires_lister(text, integer) to anon, authenticated;
grant execute on function public.gafab_commenter(text, integer, text, text, text) to anon, authenticated;
grant execute on function public.gafab_commentaire_etat(text, bigint, text, text) to anon, authenticated;
