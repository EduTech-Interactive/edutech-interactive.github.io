import type { ReactNode } from 'react';
import { Link } from '@tanstack/react-router';

interface ButtonLinkProps {
  /** Page to open, e.g. PATHS.PUBLICATIONS or '/publications' */
  to: string;
  /** 'sm' has less padding, for tight spots */
  size?: 'sm' | 'md';
  children: ReactNode;
}

/**
 * A link that looks like a button. Use it to go to another page, and <Button> for
 * actions. Don't wrap <Button> in a <Link>: a button inside a link is invalid HTML
 * and keyboard users have to tab through it twice.
 */
const ButtonLink = ({ to, size = 'md', children }: ButtonLinkProps) => (
  <Link
    to={to}
    className={`inline-block rounded-xl border border-cta-border bg-cta text-center font-nav text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-cta-hover ${size === 'sm' ? 'px-6 py-3' : 'px-7 py-3.5'}`}
  >
    {children}
  </Link>
);

export default ButtonLink;
