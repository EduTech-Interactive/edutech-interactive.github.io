/**
 * PAGE TEMPLATE: copy this folder to start a new page.
 *
 * 1. Copy pages/_template/ to pages/<your-page>/ and rename the files
 *    (template-page.tsx -> <your-page>-page.tsx, template.i18n.ts -> <your-page>.i18n.ts).
 * 2. Put components only this page uses in pages/<your-page>/components/.
 *    If a second page needs one, move it to components/shared/.
 * 3. Register your translations in i18n/i18n.ts, and change 'template' below to that namespace.
 * 4. Add a path to PATHS and a createRoute in routes/pages.tsx.
 *
 * The navbar and footer come from RootLayout (routes/root.tsx), so they're not added here.
 * To hide the footer on your page, set `staticData: { hideFooter: true }` on its route.
 */
import { useTranslation } from 'react-i18next';

const TemplatePage = () => {
  const { t } = useTranslation('template');

  return (
    <main className="font-body">
      <h1 className="font-heading">{t('title')}</h1>
      <p>{t('description')}</p>
    </main>
  );
};

export default TemplatePage;
