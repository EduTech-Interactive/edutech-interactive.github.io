import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './root'
import Homepage from '../pages/home/home-page'
import Partners from '../pages/partners/partners-page'
import Resources from '../pages/resources/resources-page'
import ResearchProjects from '../pages/research-projects/research-projects-page'
import { About } from '../pages/about/about-page'
import GenAiApps from '../pages/gen-ai-apps/gen-ai-apps-page'
import Blog from '../pages/blog/blog-page'
import Podcasts from '../pages/podcasts/podcasts-page'
import Publications from '../pages/publications/publications-page'
import GamesAndSimulations from '../pages/games-and-simulations/games-and-simulations-page'

export const PATHS = 
{
  HOME: '/',
  RESEARCH_PROJECTS: '/research-projects',
  GAMES_AND_SIMULATIONS: '/games-and-simulations',
  GEN_AI_APPS: '/gen-ai-apps',
  RESOURCES: '/resources',
  BLOG: '/blog',
  PODCAST: '/podcast',
  PUBLICATIONS: '/publications',
  PARTNERS: '/partners',
  ABOUT: '/about',
} as const;

declare module '@tanstack/react-router' 
{
  interface StaticDataRouteOption 
  {
    hideFooter?: boolean
  }
}


export const routeDefinitions = [

  //homepage
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.HOME,
    component: Homepage
  }),

  //research projects
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.RESEARCH_PROJECTS,
    component: ResearchProjects,
  }),

  //games and simulations
  //====================
  //base path
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.GAMES_AND_SIMULATIONS,
    component: GamesAndSimulations,
  }),

  //genai apps
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.GEN_AI_APPS,
    staticData: 
    {
      hideFooter: true
    },
    component: GenAiApps,
  }),

  //resources
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.RESOURCES,
    component: Resources,
  }),

  //blog
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.BLOG,
    component: Blog,
  }),

  //podcast
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.PODCAST,
    component: Podcasts,
  }),

  //publication
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.PUBLICATIONS,
    component: Publications,
  }),

  //collab
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.PARTNERS,
    component: Partners,
  }),

  //what we do
  createRoute({
    getParentRoute: () => rootRoute,
    path: PATHS.ABOUT,
    component: About,
  }),

];