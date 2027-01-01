import type { ReactNode } from 'react';

/**
 * Keeps content lined up with the navbar: same max width and side padding.
 * Use it inside full-width sections so their content still lines up, e.g.
 *
 *   <section className="bg-primary">
 *     <Container>...</Container>
 *   </section>
 */
export const Container = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className="page-gutter w-full">
    <div className={`mx-auto w-full max-w-7xl ${className}`}>{children}</div>
  </div>
);

interface PageLayoutProps {
  children: ReactNode;
  /**
   * Off (default): content is wrapped in a Container.
   * On: content spans the full window width, for pages with edge-to-edge
   * heroes or bands. Wrap the normal-width parts in <Container> yourself.
   */
  fullWidth?: boolean;
  className?: string;
}

/**
 * The outer frame every page sits in: page background, text colour and width.
 * It doesn't decide anything inside the page; that's up to each page.
 */
const PageLayout = ({ children, fullWidth = false, className = '' }: PageLayoutProps) => (
  <main className={`bg-surface text-ink ${className}`}>
    {fullWidth ? children : <Container className="py-12">{children}</Container>}
  </main>
);

export default PageLayout;
