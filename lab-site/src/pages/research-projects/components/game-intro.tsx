import { useTranslation } from 'react-i18next';
import type { ResearchGame } from '../research-games';
import PaperCard from './paper-card';

interface GameIntroProps {
  game: ResearchGame;
  /** Text colour class for the topic */
  accent: string;
}

/** Beside the screenshot: what the game is, and the paper it is based on. */
const GameIntro = ({ game, accent }: GameIntroProps) => {
  const { t } = useTranslation(['researchProjects', 'gamesAndSimulations']);

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div>
        {/*on phones the padding leaves room for the slideshow arrows*/}
        <h2 className="pr-28 font-nav text-[28px] sm:pr-0 sm:text-[clamp(30px,2.9vw,42px)] font-extrabold leading-[1.1] tracking-[-0.01em]">
          {t(`gamesAndSimulations:gameData.${game.key}.title`)}
        </h2>
        <p className={`pt-1 font-nav text-[17px] font-semibold leading-normal ${accent}`}>
          {t(`games.${game.key}.topic`)}
        </p>
        <p className="text-pretty pt-3 text-[17px] leading-normal text-deep-ink">
          {t(`games.${game.key}.description`)}
        </p>
      </div>
      {/*on wide screens the card overlaps the edge of the screenshot*/}
      <PaperCard game={game} className="relative lg:-ml-22" />
    </div>
  );
};

export default GameIntro;
