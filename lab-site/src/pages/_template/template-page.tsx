/**
 * PAGE TEMPLATE: copy this folder to start a new page.
 *
 * 1. Copy pages/_template/ to pages/<your-page>/ and rename the files
 *    (template-page.tsx -> <your-page>-page.tsx, template.i18n.ts -> <your-page>.i18n.ts).
 * 2. Put components only this page uses in pages/<your-page>/components/.
 *    If a second page needs one, move it to components/shared/.
 * 3. Register your translations in i18n/i18n.ts, and change 'template' below to that namespace.
 *    Keys are type-checked, so a typo or missing key fails the build.
 * 4. Add a path to PATHS and a createRoute in routes/pages.tsx.
 *
 * Conventions:
 * - Fonts are set site-wide (index.css): body text uses Inder, h1-h6 use Roboto. No font classes needed.
 * - Use semantic colours (bg-surface, text-ink, text-ink-muted, bg-primary, hover:bg-primary-hover,
 *   text-accent, text-highlight), not palette shades (edu-blue-400) or hex values.
 * - Full-width hero or bands? Use <PageLayout fullWidth> and wrap normal-width content in <Container>.
 *
 * The navbar and footer come from RootLayout (routes/root.tsx), so they're not added here.
 * To hide the footer on your page, set `staticData: { hideFooter: true }` on its route.
 */
import { useTranslation } from 'react-i18next';
import PageLayout from '../../components/shared/page-layout';

const TemplatePage = () => {
  const { t } = useTranslation('template');

  return (
    <PageLayout>
      <h1>{t('title')}</h1>
      <p className="text-ink-muted">{t('description')}</p>
    </PageLayout>
  );
};

export default TemplatePage;
