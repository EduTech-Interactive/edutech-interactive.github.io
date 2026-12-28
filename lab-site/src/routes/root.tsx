import { createRootRoute, Outlet, useMatches } from '@tanstack/react-router'
import Navbar from '../components/shared/navbar'
import Footer from '../components/shared/ui/footer'
import { ToastContainer } from 'react-toastify'

export const rootRoute = createRootRoute({
  component: RootLayout,
})

function RootLayout() {

  const matches = useMatches();

  const hideFooter = matches.some(
    (m) => m.staticData?.hideFooter
  )


  return (
    // full-height column, so the footer sits at the bottom of the window even on short pages
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-1">
        <Outlet />
      </div>
      {!hideFooter && <Footer />}
      <ToastContainer />
    </div>
  )
}