// Makes translation keys type-safe: t('typo') or a key from another page's
// namespace is a compile error instead of showing the raw key on the page.
import 'i18next';
import type { namespaces } from './i18n';

type Resources = { [NS in keyof typeof namespaces]: (typeof namespaces)[NS]['en'] };

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: Resources;
  }
}
