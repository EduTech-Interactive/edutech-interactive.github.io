import { useTranslation } from 'react-i18next';
import PageLayout, { Container } from '../../components/shared/page-layout';
import PageHero from '../../components/shared/page-hero';
import CtaBanner from '../../components/shared/cta-banner';
import GameSlideshow from './components/game-slideshow';
import heroImg from '/img/homepage/homepage.webp';

const ResearchProjects = () => {
  const { t } = useTranslation('researchProjects');

  return (
    <PageLayout fullWidth>
      <PageHero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        imageSrc={heroImg}
        imagePosition="72% 0%"
        phoneImagePosition="48% 0%"
      />

      {/*-mt-px hides the hairline gap some zoom levels show between the two sections*/}
      <section className="relative -mt-px bg-deep pb-18 text-white">
        <Container>
          <GameSlideshow />
        </Container>
      </section>

      <CtaBanner
        title={t('more.title')}
        description={t('more.description')}
        buttonText={t('more.button')}
        to="/publications"
      />
    </PageLayout>
  );
};

export default ResearchProjects;
