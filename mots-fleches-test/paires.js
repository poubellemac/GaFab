// Mots qui passent bien par le français, mais dont les deux traductions n'ont pas le même sens entre elles.
// Exemple : « envie » donne envy en anglais et voglia en italien. Ils sont écartés des grilles entre l'anglais et cette langue.
const FAUX_SENS = {
  es: ['soir', 'tarte', 'gros', 'devant', 'demander', 'quitter', 'enjeu', 'fusil', 'manquer', 'glaive', 'labeur', 'orée', 'égarement', 'ivraie', 'rictus', 'serre (oiseau)', 'morne', 'ténu', 'amont', 'narguer', 'chérir'],
  it: ['bonjour', 'devant', 'quitter', 'chagrin', 'cheminée', 'envie', 'esprit', 'mèche', 'nouille', 'plainte', 'ruse', 'voie', 'manquer', 'rater', 'taire', 'glas', 'chaume', 'glaive', 'orée', 'égarement', 'embûche', 'friche', 'ivraie', 'usure', 'ténu', 'éclore', 'houle', 'amont'],
  pt: ['soir', 'gros', 'devant', 'demander', 'quitter', 'étang', 'sentir', 'enjeu', 'envie', 'esprit', 'fusil', 'noyau', 'nouille', 'ruse', 'manquer', 'rater', 'glaive', 'orée', 'égarement', 'embûche', 'ivraie', 'rictus', 'serre (oiseau)', 'las', 'ténu', 'éclore', 'corvée', 'amont', 'apprivoiser', 'chérir', 'narguer'],
  de: ['genre', 'tarte', 'gros', 'tour (rotation)', 'clair', 'devant', 'encore', 'devoir', 'quitter', 'sentir', 'couture', 'envie', 'onde', 'osier', 'quai', 'ruse', 'sève', 'taux', 'voie', 'manquer', 'taire', 'flotter', 'serrer', 'glaive', 'orée', 'égarement', 'embûche', 'torpeur', 'ténu', 'épier', 'traquer', 'chimère', 'loquet', 'amont', 'chérir', 'zeste']
};
