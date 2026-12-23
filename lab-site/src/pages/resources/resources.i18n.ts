// Translations for the "resources" namespace. Use with useTranslation('resources').
// `fr` is typed from `en`, so a key missing from either language is a type error.

const en = {
  "title": "Resources",
  "cards": {
    "blog": {
      "title": "Blog",
      "description": "Design Teaching & Inclusion"
    },
    "podcast": {
      "title": "Podcast",
      "description": "Conversations on Education & AI"
    },
    "resources": {
      "title": "Resources",
      "description": "Guides & Toolkits"
    },
    "gallery": {
      "title": "Gallery",
      "description": "Photos and Videos of Events"
    }
  }
};

const fr: typeof en = {
  "title": "Ressources",
  "cards": {
    "blog": {
      "title": "Blogue",
      "description": "Enseignement du design et inclusion"
    },
    "podcast": {
      "title": "Balado",
      "description": "Discussions sur l'éducation et l'IA"
    },
    "resources": {
      "title": "Ressources",
      "description": "Guides et boîtes à outils"
    },
    "gallery": {
      "title": "Galerie",
      "description": "Photos et vidéos d'événements"
    }
  }
};

export default { en, fr };
