import { useTranslation } from 'react-i18next';
import ButtonLink from '../../../components/shared/ui/button-link';
import type { ResearchGame } from '../research-games';

/** Under the screenshot: what the paper found, how that shaped the game, and a link to the game. */
const GameFindings = ({ game }: { game: ResearchGame }) => {
  const { t } = useTranslation(['researchProjects', 'gamesAndSimulations']);
  const title = t(`gamesAndSimulations:gameData.${game.key}.title`);
  const author = t(`gamesAndSimulations:gameData.${game.key}.author`);

  const findings = [
    { heading: t('foundHeading'), text: t(`games.${game.key}.found`) },
    { heading: t('shapedHeading'), text: t(`games.${game.key}.shaped`) },
  ];

  return (
    <div className="grid gap-7 pt-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_220px] lg:gap-10">
      {findings.map(({ heading, text }) => (
        <div key={heading}>
          <h3 className="font-nav text-lg font-bold leading-[1.3]">{heading}</h3>
          <p className="text-pretty pt-2 leading-normal text-deep-ink">{text}</p>
        </div>
      ))}
      <div className="flex flex-col items-start gap-3">
        {/*games don't have their own pages yet, so this opens the list of games*/}
        <ButtonLink to="/games-and-simulations" size="sm">
          {t('viewGame', { title })}
        </ButtonLink>
        <p className="text-pretty text-sm leading-normal text-deep-ink-muted">{t('createdBy', { author })}</p>
      </div>
    </div>
  );
};

export default GameFindings;
