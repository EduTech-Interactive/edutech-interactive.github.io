import type { CSSProperties } from 'react';
import { Container } from './page-layout';

interface PageHeroProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  /** Which part of the image stays visible when it is cropped (CSS background-position) */
  imagePosition?: string;
  /** Same for phones, where much less of the image fits. Pick a plain part: the text sits on top of it */
  phoneImagePosition?: string;
}

/**
 * Full-width image at the top of a page. It fades into bg-deep, so follow it with a
 * bg-deep section. The top padding leaves room for the navbar floating over the image:
 * set `staticData: { floatingNavbar: true }` on the page's route.
 */
const PageHero = ({ title, subtitle, imageSrc, imagePosition = 'center', phoneImagePosition = imagePosition }: PageHeroProps) => (
  <section
    className="relative bg-deep bg-cover bg-no-repeat [background-position:var(--hero-phone-position)] sm:[background-position:var(--hero-position)] pb-14 pt-32 text-white"
    style={
      {
        backgroundImage: `url('${imageSrc}')`,
        '--hero-position': imagePosition,
        '--hero-phone-position': phoneImagePosition,
      } as CSSProperties
    }
  >
    {/*keeps the navbar links readable over the light parts of the picture*/}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 h-37.5 bg-linear-to-b from-hero-shade/95 via-hero-shade/85 to-hero-shade/0"
    />
    {/*between phone and laptop widths the text sits on top of the picture, so darken it to keep the text readable*/}
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-deep/65 min-[480px]:block lg:hidden" />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-linear-to-b from-deep/0 via-deep/55 via-55% to-deep"
    />
    <Container className="relative">
      <div className="flex max-w-150 flex-col gap-4.5">
        <h1 className="text-balance font-nav text-[clamp(34px,3.8vw,52px)] font-extrabold leading-[1.08] tracking-[-0.01em]">
          {title}
        </h1>
        <p className="max-w-130 text-pretty text-[clamp(17px,1.4vw,20px)] leading-[1.55] text-deep-ink">
          {subtitle}
        </p>
      </div>
    </Container>
  </section>
);

export default PageHero;
