import type research from './research-projects.i18n';
import type gamesAndSimulations from '../games-and-simulations/games-and-simulations.i18n';

import bioBotImg from '/img/games-and-simulations/biorobot.webp';
import earthCodexImg from '/img/games-and-simulations/earthcodex.webp';
import geneDoomImg from '/img/games-and-simulations/genedoom.webp';

// A game needs text in both places, so a missing translation is a type error
type GameKey = keyof typeof research.en.games & keyof typeof gamesAndSimulations.en.gameData;

export interface ResearchGame {
  key: GameKey;
  /** Used in the page link, e.g. /research-projects#biobot */
  id: string;
  imageSrc: string;
  /** Link to the paper. Until it is set, "Read the paper" shows but can't be clicked */
  paperUrl?: string;
}

/**
 * The games on the research page, in the order they appear. Everything on the page is
 * built from this list. To add a game:
 *
 * 1. Add its research text under `games` in research-projects.i18n.ts (English and French).
 *    The title and author come from `gameData` in games-and-simulations.i18n.ts,
 *    so use the same key as there.
 * 2. Add a line here.
 */
export const RESEARCH_GAMES: ResearchGame[] = [
  { key: 'bioBot', id: 'biobot', imageSrc: bioBotImg },
  { key: 'earthCodex', id: 'earth-codex', imageSrc: earthCodexImg },
  { key: 'geneDoom', id: 'genedoom', imageSrc: geneDoomImg },
];

const ACCENTS = ['text-logo-blue', 'text-logo-gold', 'text-logo-orange'];

/** Accent colour for the game at this position. Repeats after three games. */
export const accentClass = (index: number) => ACCENTS[index % ACCENTS.length];
