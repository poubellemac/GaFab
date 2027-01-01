-- ============================================================
-- Mots fléchés : Hall of Fame dans Supabase (version 9.1 du jeu)
-- Projet : BAC À SABLE (hepwtaxbnxnpmancrrxe)
--
-- À coller en entier dans Supabase > SQL Editor > New query, puis « Run ».
-- Rien à modifier. Il met aussi à jour la version précédente : les scores
-- déjà inscrits sont gardés, et on peut le relancer sans risque.
--
-- Protections, car le jeu est public et sans code :
-- - La table est fermée : la clé publique ne peut ni la lire ni y écrire.
-- - Le jeu passe par 2 fonctions : lire le classement, proposer un score.
-- - Un même nom a 3 places au plus dans chaque tableau.
-- - Un score hors des 10 premiers n'est pas écrit. Il y a 200 tableaux
--   (5 langues x 2 sens x 4 niveaux x 5 tailles) de 10 lignes, donc 2000 lignes
--   au maximum.
-- - Nom de 12 caractères au plus, temps entre 30 secondes et 24 heures.
-- - 10 nouveaux scores au plus par minute, tous joueurs confondus.
-- ============================================================

create table if not exists public.gafab_mots_scores (
  id       bigint generated always as identity primary key,
  sens     text not null,
  niveau   text not null check (niveau in ('debut', 'moyen', 'bon', 'expert')),
  nom      text not null check (char_length(nom) between 1 and 12),
  temps_ms integer not null check (temps_ms between 30000 and 86400000),
  indices  integer not null check (indices between 0 and 100),
  cree_le  timestamptz not null default now()
);

-- La version précédente limitait chaque nom à une seule ligne : on retire cette limite.
-- Seul l'index est retiré, pas les scores.
drop index if exists public.gafab_mots_scores_joueur;

-- Taille de la grille : les scores déjà inscrits sont des grilles 10 x 10.
alter table public.gafab_mots_scores
  add column if not exists taille integer not null default 10 check (taille in (10, 12, 15));

-- Grandes grilles : 1520 veut dire 15 x 20, et 20 veut dire 20 x 20. Elles ont plus de lettres, donc plus d'indices possibles.
alter table public.gafab_mots_scores drop constraint if exists gafab_mots_scores_taille_check;
alter table public.gafab_mots_scores add constraint gafab_mots_scores_taille_check check (taille in (10, 12, 15, 1520, 20));
alter table public.gafab_mots_scores drop constraint if exists gafab_mots_scores_indices_check;
alter table public.gafab_mots_scores add constraint gafab_mots_scores_indices_check check (indices between 0 and 400);

-- Langues : anglais, espagnol, italien, portugais, allemand, chacune face au français.
alter table public.gafab_mots_scores drop constraint if exists gafab_mots_scores_sens_check;
alter table public.gafab_mots_scores add constraint gafab_mots_scores_sens_check check (sens in (
  'en-fr', 'fr-en', 'es-fr', 'fr-es', 'it-fr', 'fr-it', 'pt-fr', 'fr-pt', 'de-fr', 'fr-de'));

-- Niveau Expert.
alter table public.gafab_mots_scores drop constraint if exists gafab_mots_scores_niveau_check;
alter table public.gafab_mots_scores add constraint gafab_mots_scores_niveau_check
  check (niveau in ('debut', 'moyen', 'bon', 'expert'));

alter table public.gafab_mots_scores enable row level security;
revoke all on table public.gafab_mots_scores from public, anon, authenticated;

-- Tous les tableaux d'un coup
create or replace function public.gafab_mots_tableaux()
returns table (taille integer, sens text, niveau text, rang integer, nom text, temps_ms integer, indices integer)
language sql stable security definer set search_path = ''
as $$
  select s.taille, s.sens, s.niveau,
         (row_number() over (partition by s.taille, s.sens, s.niveau order by s.temps_ms, s.id))::integer,
         s.nom, s.temps_ms, s.indices
  from public.gafab_mots_scores s
  order by 1, 2, 3, 4;
$$;

-- Même chose pour les pages de la version 4 restées ouvertes : 10 x 10 seulement
create or replace function public.gafab_mots_classement()
returns table (sens text, niveau text, rang integer, nom text, temps_ms integer, indices integer)
language sql stable security definer set search_path = ''
as $$
  select s.sens, s.niveau,
         (row_number() over (partition by s.sens, s.niveau order by s.temps_ms, s.id))::integer,
         s.nom, s.temps_ms, s.indices
  from public.gafab_mots_scores s
  where s.taille = 10
  order by 1, 2, 3;
$$;

-- Propose un score. Renvoie :
--   {"rang": 2}                          le score est inscrit à la 2e place
--   {"raison": "nom", "limite": 133000}  ce nom a déjà 3 temps au moins aussi bons
--   {"raison": "dix", "limite": 250000}  les 10 places sont prises par des temps au moins aussi bons
create or replace function public.gafab_mots_proposer(
  p_sens text, p_niveau text, p_nom text, p_temps_ms integer, p_indices integer, p_taille integer)
returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_nom    text;
  v_id     bigint;
  v_nombre integer;
  v_limite integer;
begin
  if p_sens is null or p_sens not in (
       'en-fr', 'fr-en', 'es-fr', 'fr-es', 'it-fr', 'fr-it', 'pt-fr', 'fr-pt', 'de-fr', 'fr-de')
     or p_niveau is null or p_niveau not in ('debut', 'moyen', 'bon', 'expert') then
    raise exception 'Tableau inconnu';
  end if;
  if p_taille is null or p_taille not in (10, 12, 15, 1520, 20) then
    raise exception 'Taille inconnue';
  end if;
  if p_nom is null or char_length(p_nom) > 40 then raise exception 'Nom incorrect'; end if;
  v_nom := btrim(regexp_replace(p_nom, '\s+', ' ', 'g'));
  if char_length(v_nom) not between 1 and 12 or v_nom !~ '^[[:alnum:] ''._-]+$' then
    raise exception 'Nom incorrect';
  end if;
  -- Chaque indice ajoute 15 secondes : le temps ne peut pas être plus petit que ce malus.
  if p_indices is null or p_indices not between 0 and 400
     or p_temps_ms is null or p_temps_ms not between 30000 and 86400000
     or p_temps_ms < p_indices * 15000 then
    raise exception 'Temps incorrect';
  end if;

  -- Un seul enregistrement à la fois, pour que les limites tiennent toujours.
  perform pg_advisory_xact_lock(hashtext('gafab_mots_scores'));

  -- Même nom et même temps à la milliseconde : c'est un score renvoyé après une coupure.
  select s.id into v_id from public.gafab_mots_scores s
    where s.taille = p_taille and s.sens = p_sens and s.niveau = p_niveau and lower(s.nom) = lower(v_nom)
      and s.temps_ms = p_temps_ms and s.indices = p_indices
    limit 1;

  if v_id is null then
    select count(*), max(s.temps_ms) into v_nombre, v_limite from public.gafab_mots_scores s
      where s.taille = p_taille and s.sens = p_sens and s.niveau = p_niveau and lower(s.nom) = lower(v_nom);
    if v_nombre >= 3 and p_temps_ms >= v_limite then
      return jsonb_build_object('raison', 'nom', 'limite', v_limite);
    end if;

    select count(*), max(s.temps_ms) into v_nombre, v_limite from public.gafab_mots_scores s
      where s.taille = p_taille and s.sens = p_sens and s.niveau = p_niveau;
    if v_nombre >= 10 and p_temps_ms >= v_limite then
      return jsonb_build_object('raison', 'dix', 'limite', v_limite);
    end if;

    if (select count(*) from public.gafab_mots_scores s
        where s.cree_le > now() - interval '1 minute') >= 10 then
      raise exception 'Trop de scores en même temps, réessayez dans une minute';
    end if;

    insert into public.gafab_mots_scores (taille, sens, niveau, nom, temps_ms, indices)
      values (p_taille, p_sens, p_niveau, v_nom, p_temps_ms, p_indices)
      returning id into v_id;
    -- Le 4e temps de ce nom sort du tableau, puis le 11e du tableau.
    delete from public.gafab_mots_scores where id in (
      select s.id from public.gafab_mots_scores s
      where s.taille = p_taille and s.sens = p_sens and s.niveau = p_niveau and lower(s.nom) = lower(v_nom)
      order by s.temps_ms, s.id offset 3);
    delete from public.gafab_mots_scores where id in (
      select s.id from public.gafab_mots_scores s
      where s.taille = p_taille and s.sens = p_sens and s.niveau = p_niveau
      order by s.temps_ms, s.id offset 10);
  end if;

  return (select jsonb_build_object('rang', count(*)) from public.gafab_mots_scores s
    where s.taille = p_taille and s.sens = p_sens and s.niveau = p_niveau and (s.temps_ms, s.id) <= (p_temps_ms, v_id));
end;
$$;

-- Sans la taille : une grille 10 x 10.
create or replace function public.gafab_mots_proposer(
  p_sens text, p_niveau text, p_nom text, p_temps_ms integer, p_indices integer)
returns jsonb
language sql security definer set search_path = ''
as $$
  select public.gafab_mots_proposer(p_sens, p_niveau, p_nom, p_temps_ms, p_indices, 10);
$$;

-- Ancien nom, encore appelé par une page de la version 3 restée ouverte.
create or replace function public.gafab_mots_ajouter(
  p_sens text, p_niveau text, p_nom text, p_temps_ms integer, p_indices integer)
returns integer
language sql security definer set search_path = ''
as $$
  select (public.gafab_mots_proposer(p_sens, p_niveau, p_nom, p_temps_ms, p_indices) ->> 'rang')::integer;
$$;

-- Droits : la clé publique n'a accès qu'à ces fonctions.
revoke all on function public.gafab_mots_tableaux() from public;
revoke all on function public.gafab_mots_classement() from public;
revoke all on function public.gafab_mots_proposer(text, text, text, integer, integer, integer) from public;
revoke all on function public.gafab_mots_proposer(text, text, text, integer, integer) from public;
revoke all on function public.gafab_mots_ajouter(text, text, text, integer, integer) from public;
grant execute on function public.gafab_mots_tableaux() to anon, authenticated;
grant execute on function public.gafab_mots_proposer(text, text, text, integer, integer, integer) to anon, authenticated;
grant execute on function public.gafab_mots_classement() to anon, authenticated;
grant execute on function public.gafab_mots_proposer(text, text, text, integer, integer) to anon, authenticated;
grant execute on function public.gafab_mots_ajouter(text, text, text, integer, integer) to anon, authenticated;

notify pgrst, 'reload schema';

select 'Hall of Fame prêt (version 9.1)' as resultat, count(*) as scores from public.gafab_mots_scores;

-- Pour retirer plus tard un nom gênant, lancer seulement cette ligne, sans les tirets :
-- delete from public.gafab_mots_scores where lower(nom) = lower('LE NOM');
