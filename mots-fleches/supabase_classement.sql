-- ============================================================
-- Mots fléchés : Hall of Fame dans Supabase
-- Projet : BAC À SABLE (hepwtaxbnxnpmancrrxe)
--
-- À coller en entier dans Supabase > SQL Editor > New query, puis « Run ».
-- Rien à modifier. Le script peut être relancé sans perdre les scores.
--
-- Protections, car le jeu est public et sans code :
-- - La table est fermée : la clé publique ne peut ni la lire ni y écrire.
-- - Le jeu passe par 2 fonctions : lire le classement, proposer un score.
-- - Un score hors des 10 premiers n'est pas écrit. Il y a 6 tableaux de
--   10 lignes, donc 60 lignes au maximum.
-- - Nom de 12 caractères au plus, temps entre 30 secondes et 24 heures.
-- - 10 nouveaux scores au plus par minute, tous joueurs confondus.
-- ============================================================

create table if not exists public.gafab_mots_scores (
  id       bigint generated always as identity primary key,
  sens     text not null check (sens in ('en-fr', 'fr-en')),
  niveau   text not null check (niveau in ('debut', 'moyen', 'bon')),
  nom      text not null check (char_length(nom) between 1 and 12),
  temps_ms integer not null check (temps_ms between 30000 and 86400000),
  indices  integer not null check (indices between 0 and 100),
  cree_le  timestamptz not null default now()
);

-- Un joueur n'a qu'une ligne par tableau : son meilleur temps.
create unique index if not exists gafab_mots_scores_joueur
  on public.gafab_mots_scores (sens, niveau, lower(nom));

alter table public.gafab_mots_scores enable row level security;
revoke all on table public.gafab_mots_scores from public, anon, authenticated;

-- Les 6 tableaux d'un coup
create or replace function public.gafab_mots_classement()
returns table (sens text, niveau text, rang integer, nom text, temps_ms integer, indices integer)
language sql stable security definer set search_path = ''
as $$
  select s.sens, s.niveau,
         (row_number() over (partition by s.sens, s.niveau order by s.temps_ms, s.id))::integer,
         s.nom, s.temps_ms, s.indices
  from public.gafab_mots_scores s
  order by 1, 2, 3;
$$;

-- Propose un score. Renvoie le rang obtenu, ou rien si le temps n'entre pas
-- dans les 10 premiers ou ne bat pas le temps déjà inscrit à ce nom.
create or replace function public.gafab_mots_ajouter(
  p_sens text, p_niveau text, p_nom text, p_temps_ms integer, p_indices integer)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare
  v_nom    text;
  v_ancien integer;
  v_devant integer;
begin
  if p_sens is null or p_sens not in ('en-fr', 'fr-en')
     or p_niveau is null or p_niveau not in ('debut', 'moyen', 'bon') then
    raise exception 'Tableau inconnu';
  end if;
  if p_nom is null or char_length(p_nom) > 40 then raise exception 'Nom incorrect'; end if;
  v_nom := btrim(regexp_replace(p_nom, '\s+', ' ', 'g'));
  if char_length(v_nom) not between 1 and 12 or v_nom !~ '^[[:alnum:] ''._-]+$' then
    raise exception 'Nom incorrect';
  end if;
  -- Chaque indice ajoute 30 secondes : le temps ne peut pas être plus petit que ce malus.
  if p_indices is null or p_indices not between 0 and 100
     or p_temps_ms is null or p_temps_ms not between 30000 and 86400000
     or p_temps_ms < p_indices * 30000 then
    raise exception 'Temps incorrect';
  end if;

  -- Un seul enregistrement à la fois, pour que les limites tiennent toujours.
  perform pg_advisory_xact_lock(hashtext('gafab_mots_scores'));

  select s.temps_ms into v_ancien from public.gafab_mots_scores s
    where s.sens = p_sens and s.niveau = p_niveau and lower(s.nom) = lower(v_nom);
  if v_ancien <= p_temps_ms then return null; end if;

  select count(*) into v_devant from public.gafab_mots_scores s
    where s.sens = p_sens and s.niveau = p_niveau and s.temps_ms <= p_temps_ms;
  if v_devant >= 10 then return null; end if;

  if (select count(*) from public.gafab_mots_scores s
      where s.cree_le > now() - interval '1 minute') >= 10 then
    raise exception 'Trop de scores en même temps, réessayez dans une minute';
  end if;

  delete from public.gafab_mots_scores s
    where s.sens = p_sens and s.niveau = p_niveau and lower(s.nom) = lower(v_nom);
  insert into public.gafab_mots_scores (sens, niveau, nom, temps_ms, indices)
    values (p_sens, p_niveau, v_nom, p_temps_ms, p_indices);
  -- Le 11e sort du tableau.
  delete from public.gafab_mots_scores where id in (
    select s.id from public.gafab_mots_scores s
    where s.sens = p_sens and s.niveau = p_niveau
    order by s.temps_ms, s.id offset 10);

  return v_devant + 1;
end;
$$;

-- Droits : la clé publique n'a accès qu'à ces 2 fonctions.
revoke all on function public.gafab_mots_classement() from public;
revoke all on function public.gafab_mots_ajouter(text, text, text, integer, integer) from public;
grant execute on function public.gafab_mots_classement() to anon, authenticated;
grant execute on function public.gafab_mots_ajouter(text, text, text, integer, integer) to anon, authenticated;

notify pgrst, 'reload schema';

select 'Hall of Fame prêt' as resultat, count(*) as scores from public.gafab_mots_scores;

-- Pour retirer plus tard un nom gênant, lancer seulement cette ligne, sans les tirets :
-- delete from public.gafab_mots_scores where lower(nom) = lower('LE NOM');
