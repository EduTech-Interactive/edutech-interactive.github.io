import { Link } from '@tanstack/react-router';
import { useTranslation } from 'react-i18next';
import { RESEARCH_GAMES, accentClass } from '../research-games';

/** Links in the hero that jump to each game further down the page. */
const GameIndex = () => {
  const { t } = useTranslation(['researchProjects', 'gamesAndSimulations']);

  // nothing to choose between
  if (RESEARCH_GAMES.length < 2) return null;

  return (
    <nav
      aria-label={t('gameIndexLabel')}
      className="grid max-w-190 grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-x-8 gap-y-7 pt-14"
    >
      {RESEARCH_GAMES.map((game, index) => (
        <Link
          key={game.key}
          to="."
          hash={game.id}
          activeOptions={{ includeHash: true }}
          className={`flex flex-col gap-1.5 border-t-3 border-current pt-4.5 transition-transform hover:-translate-y-0.75 ${accentClass(index)}`}
        >
          <span className="font-nav text-[17px] font-bold leading-[1.3] text-white">
            {t(`gamesAndSimulations:gameData.${game.key}.title`)}
          </span>
          <span className="text-[15px] leading-normal text-deep-ink">
            {t(`games.${game.key}.topic`)}
          </span>
        </Link>
      ))}
    </nav>
  );
};

export default GameIndex;
