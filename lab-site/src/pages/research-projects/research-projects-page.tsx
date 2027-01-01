import { useTranslation } from 'react-i18next';
import PageLayout from '../../components/shared/page-layout';
import PageHero from '../../components/shared/page-hero';
import GameIndex from './components/game-index';
import heroImg from '/img/homepage/homepage.webp';

const ResearchProjects = () => {
  const { t } = useTranslation('researchProjects');

  return (
    <PageLayout fullWidth>
      <PageHero
        title={t('hero.title')}
        subtitle={t('hero.subtitle')}
        imageSrc={heroImg}
        imagePosition="72.5% 50%"
      >
        <GameIndex />
      </PageHero>
    </PageLayout>
  );
};

export default ResearchProjects;
