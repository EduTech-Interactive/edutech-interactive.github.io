import { createRootRoute } from '@tanstack/react-router'
import RootLayout from '../components/shared/root-layout'

// The layout component lives in its own file: React fast refresh (and the
// react-refresh lint rule) needs component files to export only components.
export const rootRoute = createRootRoute({
  component: RootLayout,
})
