import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Each page keeps its translations next to it in pages/<page>/<page>.i18n.ts.
// Register a page's file here. The key is the namespace the page passes to
// useTranslation('<namespace>'). Shared strings (navbar etc.) live in "common".
import common from './common.i18n';
import home from '../pages/home/home.i18n';
import about from '../pages/about/about.i18n';
import blog from '../pages/blog/blog.i18n';
import gamesAndSimulations from '../pages/games-and-simulations/games-and-simulations.i18n';
import genAiApps from '../pages/gen-ai-apps/gen-ai-apps.i18n';
import partners from '../pages/partners/partners.i18n';
import podcasts from '../pages/podcasts/podcasts.i18n';
import publications from '../pages/publications/publications.i18n';
import researchProjects from '../pages/research-projects/research-projects.i18n';
import resources from '../pages/resources/resources.i18n';
// Registered only so the template page type-checks. Nothing routes to it.
import template from '../pages/_template/template.i18n';

export const namespaces = {
  common,
  home,
  about,
  blog,
  gamesAndSimulations,
  genAiApps,
  partners,
  podcasts,
  publications,
  researchProjects,
  resources,
  template,
};

const languages = ['en', 'fr'] as const;

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: Object.fromEntries(
      languages.map((lng) => [
        lng,
        Object.fromEntries(Object.entries(namespaces).map(([ns, t]) => [ns, t[lng]])),
      ])
    ),
    ns: Object.keys(namespaces),
    defaultNS: 'common',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false //react already escapes values
    }
  });

export default i18n;
