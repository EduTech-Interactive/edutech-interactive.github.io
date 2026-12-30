import { Outlet, useMatches } from '@tanstack/react-router'
import Navbar from './navbar'
import Footer from './ui/footer'
import { ToastContainer } from 'react-toastify'

// The frame around every page: navbar, the current page, then the footer.
// A route can hide the footer with `staticData: { hideFooter: true }`.
export default function RootLayout() {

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
