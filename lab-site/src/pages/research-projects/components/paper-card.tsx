import { useTranslation } from 'react-i18next';
import type { ResearchGame } from '../research-games';

interface PaperCardProps {
  game: ResearchGame;
  className?: string;
}

/** Light card with the paper a game is based on. */
const PaperCard = ({ game, className = '' }: PaperCardProps) => {
  const { t } = useTranslation('researchProjects');

  return (
    <div
      className={`rounded-2xl bg-paper px-6 pb-3 pt-5 text-paper-ink shadow-[0_20px_40px_-16px_rgb(0_0_0/0.5)] ${className}`}
    >
      <p className="font-nav text-sm font-semibold leading-normal text-paper-accent">{t('basedOnLabel')}</p>
      <h3 className="text-pretty pt-1 font-nav text-[19px] font-bold leading-[1.3]">
        {t(`games.${game.key}.paper.title`)}
      </h3>
      <p className="pt-1.5 text-[15px] leading-normal text-paper-ink-muted">
        {t(`games.${game.key}.paper.authors`)} {t(`games.${game.key}.paper.source`)}
      </p>
      {/*without a paperUrl this has no href, so it shows but can't be clicked*/}
      <a
        href={game.paperUrl}
        target="_blank"
        rel="noopener"
        className="inline-block font-nav text-[15px] font-semibold leading-11 underline underline-offset-5"
      >
        {t('readPaper')} <span aria-hidden="true">→</span>
      </a>
    </div>
  );
};

export default PaperCard;
