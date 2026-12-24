import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { emailHref, navItems, profile } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { Button } from './Button'

const sectionIds = navItems.map((n) => n.id)

export function Logo() {
  return (
    <Link to="/#top" className="flex items-start gap-0.5 font-semibold whitespace-nowrap" aria-label={`${profile.name}, home`}>
      <span className="font-display text-[22px] leading-[1.2] tracking-[-0.012em] text-navy">{profile.name}</span>
      <span className="label text-coral" aria-hidden="true">
        ®
      </span>
    </Link>
  )
}

export function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(sectionIds, isHome) ?? (isHome ? null : 'work')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)

  // Close the mobile menu on navigation (adjusting state during render, per React docs).
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock scroll and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open ? 'bg-ivory/90 shadow-[0_1px_0_#172b4d1a] backdrop-blur-md' : 'bg-ivory'
      }`}
    >
      <nav aria-label="Main" className="container-page relative flex items-center justify-between py-4 lg:py-5">
        <Logo />

        {/* Centre pill menu (Figma: Menu) */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 gap-1 rounded-full bg-navy p-1.5 lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.id
            return (
              <li key={item.id}>
                <Link
                  to={{ pathname: '/', hash: `#${item.id}` }}
                  aria-current={isActive ? 'true' : undefined}
                  className="label relative block rounded-full px-[18px] py-2.5 text-ivory transition-opacity hover:opacity-80"
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-cobalt"
                      transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              </li>
            )
          })}
        </ul>

        <div className="hidden items-center gap-5 lg:flex">
          <a href={emailHref} target="_blank" rel="noreferrer" className="text-sm leading-[1.5] text-navy underline underline-offset-2 hover:text-cobalt xl:inline hidden">
            {profile.email}
          </a>
          <Button href={emailHref}>Let’s talk</Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="grid size-11 place-items-center rounded-full bg-navy text-ivory lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="h-[calc(100dvh-4.75rem)] overflow-y-auto bg-ivory lg:hidden"
          >
            <ul className="container-page flex flex-col pt-4">
              {navItems.map((item, i) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  className="border-b border-navy/15"
                >
                  <Link
                    to={{ pathname: '/', hash: `#${item.id}` }}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5 font-display text-4xl font-bold uppercase tracking-[-0.03em]"
                  >
                    {item.label}
                    <span className="label text-coral">0{i + 1}</span>
                  </Link>
                </motion.li>
              ))}
            </ul>
            <div className="container-page pt-8 pb-10">
              <Button href={emailHref} className="w-full justify-center">
                Let’s talk
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
