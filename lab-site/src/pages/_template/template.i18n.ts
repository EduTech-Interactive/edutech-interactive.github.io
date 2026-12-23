// Translations for the "template" namespace. Use with useTranslation('template').
// `fr` is typed from `en`, so a key missing from either language is a type error.

const en = {
  "title": "Page title",
  "description": "Page description."
};

const fr: typeof en = {
  "title": "Titre de la page",
  "description": "Description de la page."
};

export default { en, fr };
