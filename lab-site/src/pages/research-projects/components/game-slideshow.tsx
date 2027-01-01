import { useRef, type ReactNode, type TouchEvent } from 'react';
import { useLocation, useNavigate } from '@tanstack/react-router';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { RESEARCH_GAMES, accentClass, type ResearchGame } from '../research-games';
import GameFindings from './game-findings';
import GameIntro from './game-intro';

const SWIPE_DISTANCE = 50;

const fadeClass = (isCurrent: boolean) =>
  `transition-[opacity,visibility] duration-300 motion-reduce:transition-none ${isCurrent ? '' : 'invisible opacity-0'}`;

const arrowClass =
  'flex size-11 cursor-pointer items-center justify-center rounded-full bg-white/12 transition-colors hover:bg-white/18';

interface StackProps {
  current: number;
  children: (game: ResearchGame, index: number) => ReactNode;
}

/** Puts every game in the same spot and shows the current one, so the page height never changes. */
const Stack = ({ current, children }: StackProps) => (
  <div className="grid">
    {RESEARCH_GAMES.map((game, index) => (
      <div
        key={game.key}
        inert={index !== current}
        className={`col-start-1 row-start-1 min-w-0 ${fadeClass(index === current)}`}
      >
        {children(game, index)}
      </div>
    ))}
  </div>
);

/**
 * Shows one game at a time, picked with the tabs, or with arrows on phones. The current game is
 * the one in the URL (/research-projects#biobot), so a game can be linked to. No game in the
 * URL means the first one.
 */
const GameSlideshow = () => {
  const { t } = useTranslation(['researchProjects', 'gamesAndSimulations']);
  const navigate = useNavigate();
  const hash = useLocation({ select: (location) => location.hash });
  const touchStart = useRef({ x: 0, y: 0 });

  const count = RESEARCH_GAMES.length;
  const hasMany = count > 1;
  const current = Math.max(0, RESEARCH_GAMES.findIndex((game) => game.id === hash));
  const titleOf = (index: number) =>
    t(`gamesAndSimulations:gameData.${RESEARCH_GAMES[index].key}.title`);

  // Goes past the last game back to the first, and the other way around.
  // The page stays where it is, and the back button skips over games you flipped through.
  const goTo = (index: number) =>
    navigate({
      to: '.',
      hash: RESEARCH_GAMES[(index + count) % count].id,
      replace: true,
      resetScroll: false,
      hashScrollIntoView: false,
    });

  const onTouchStart = (e: TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    // ignore taps and up/down scrolling
    if (!hasMany || Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    goTo(dx < 0 ? current + 1 : current - 1);
  };

  return (
    <div role="group" aria-roledescription="carousel" aria-label={t('slideshowLabel')}>
      {hasMany && (
        <div className="hidden gap-7 overflow-x-auto border-b border-white/16 [scrollbar-width:none] sm:flex">
          {RESEARCH_GAMES.map((game, index) => (
            <button
              key={game.key}
              type="button"
              aria-current={index === current}
              onClick={() => goTo(index)}
              // the accent colours the line under the tab, the span keeps the text white
              className={`min-h-14 min-w-28 max-w-70 flex-[1_0_auto] cursor-pointer border-b-3 text-left font-nav font-semibold transition-opacity hover:opacity-100 focus-visible:-outline-offset-2 ${accentClass(index)} ${index === current ? 'border-current' : 'border-transparent opacity-75'}`}
            >
              <span className="text-white">{titleOf(index)}</span>
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 pt-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10">
        <div className="relative grid gap-3.5">
          <div
            className="relative aspect-video min-h-full w-full overflow-hidden rounded-[20px] bg-black"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {RESEARCH_GAMES.map((game, index) => (
              <img
                key={game.key}
                // links like #biobot scroll here: the margin leaves room for the navbar and tabs
                id={game.id}
                src={game.imageSrc}
                alt={t(`games.${game.key}.imageAlt`)}
                className={`absolute inset-0 size-full scroll-mt-40 object-cover ${fadeClass(index === current)}`}
              />
            ))}
          </div>

          {/*phones have no room for the tabs: bars show which game this is, and the arrows sit beside its title*/}
          {hasMany && (
            <>
              <div aria-hidden="true" className="flex gap-1.5 sm:hidden">
                {RESEARCH_GAMES.map((game, index) => (
                  <span
                    key={game.key}
                    className={`h-1 flex-1 rounded-full transition-colors ${index === current ? `bg-current ${accentClass(index)}` : 'bg-white/20'}`}
                  />
                ))}
              </div>
              <div className="absolute right-0 top-[calc(100%+24px)] z-10 flex gap-2 sm:hidden">
                <button type="button" aria-label={t('previousGame')} onClick={() => goTo(current - 1)} className={arrowClass}>
                  <ChevronLeft size={22} aria-hidden="true" />
                </button>
                <p aria-live="polite" className="sr-only">
                  {titleOf(current)}, {current + 1} / {count}
                </p>
                <button type="button" aria-label={t('nextGame')} onClick={() => goTo(current + 1)} className={arrowClass}>
                  <ChevronRight size={22} aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>

        <Stack current={current}>
          {(game, index) => <GameIntro game={game} accent={accentClass(index)} />}
        </Stack>
      </div>

      <Stack current={current}>{(game) => <GameFindings game={game} />}</Stack>
    </div>
  );
};

export default GameSlideshow;
