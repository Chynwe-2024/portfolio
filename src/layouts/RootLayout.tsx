import { MotionConfig } from 'motion/react'
import { Outlet } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'
import { ScrollManager } from '../components/ScrollManager'

export function RootLayout() {
  return (
    <MotionConfig reducedMotion="user">
      <div id="top" tabIndex={-1} className="outline-none" />
      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-paper transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
    </MotionConfig>
  )
}
