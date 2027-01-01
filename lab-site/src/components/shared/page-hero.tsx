import type { ReactNode } from 'react';
import { Container } from './page-layout';

interface PageHeroProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  /** Which part of the image stays visible when it is cropped (CSS background-position) */
  imagePosition?: string;
  /** Extra content under the subtitle, e.g. buttons or a list of links */
  children?: ReactNode;
}

/**
 * Full-width image at the top of a page. It fades into bg-deep, so follow it with a
 * bg-deep section. The top padding leaves room for the navbar floating over the image:
 * set `staticData: { floatingNavbar: true }` on the page's route.
 */
const PageHero = ({ title, subtitle, imageSrc, imagePosition = 'center', children }: PageHeroProps) => (
  <section
    className="relative flex min-h-130 items-center bg-deep bg-cover bg-no-repeat pb-26 pt-42 text-white"
    style={{ backgroundImage: `url('${imageSrc}')`, backgroundPosition: imagePosition }}
  >
    {/*on smaller screens the text sits on top of the picture, so darken it to keep the text readable*/}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-deep/65 lg:hidden" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-b from-deep/0 via-deep/55 via-55% to-deep"
    />
    <Container className="relative">
      <div className="flex max-w-160 flex-col gap-6">
        <h1 className="text-balance font-nav text-[clamp(36px,4.4vw,58px)] font-extrabold leading-[1.08] tracking-[-0.01em]">
          {title}
        </h1>
        <p className="max-w-140 text-pretty text-[clamp(18px,1.8vw,22px)] leading-[1.6] text-deep-ink">
          {subtitle}
        </p>
      </div>
      {children}
    </Container>
  </section>
);

export default PageHero;
