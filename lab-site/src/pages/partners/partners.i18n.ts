// Translations for the "partners" namespace. Use with useTranslation('partners').
// `fr` is typed from `en`, so a key missing from either language is a type error.

const en = {
  "fundingSection": {
    "title": "Funding & Support",
    "desc": "EDUQLASSE’s activities are supported through institutional and program-based funding that enables pedagogical innovation and applied research in higher education.",
    "subtitle": "Supported By"
  },
  "collabSection": {
    "title": "Collaborate With Us",
    "proposeBtn": "Propose a Collaboration",
    "joinBtn": "Join the Lab"
  }
};

const fr: typeof en = {
  "fundingSection": {
    "title": "Financement et soutien",
    "desc": "Les activités d’EDUQLASSE sont soutenues par des financements institutionnels et sectoriels qui permettent l’innovation pédagogique et la recherche appliquée en enseignement supérieur.",
    "subtitle": "Soutenu par"
  },
  "collabSection": {
    "title": "Collaborer avec nous",
    "proposeBtn": "Proposer une collaboration",
    "joinBtn": "Rejoindre le laboratoire"
  }
};

export default { en, fr };
