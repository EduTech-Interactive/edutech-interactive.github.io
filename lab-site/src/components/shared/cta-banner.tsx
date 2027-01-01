import { Container } from './page-layout';
import ButtonLink from './ui/button-link';

interface CtaBannerProps {
  title: string;
  description: string;
  buttonText: string;
  /** Page the button opens */
  to: string;
}

/** Full-width light band that points visitors to another page, usually the last thing on a page. */
const CtaBanner = ({ title, description, buttonText, to }: CtaBannerProps) => (
  <section className="bg-paper py-14 text-paper-ink">
    <Container className="flex flex-wrap items-center justify-between gap-x-16 gap-y-6">
      <div className="flex max-w-160 flex-col gap-2">
        <h2 className="text-balance font-nav text-[clamp(26px,2.4vw,34px)] font-extrabold leading-[1.15] tracking-[-0.01em]">
          {title}
        </h2>
        <p className="text-pretty text-[17px] leading-[1.6] text-paper-ink-muted">{description}</p>
      </div>
      <ButtonLink to={to}>{buttonText}</ButtonLink>
    </Container>
  </section>
);

export default CtaBanner;
