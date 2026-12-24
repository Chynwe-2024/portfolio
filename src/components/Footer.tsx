import { Link } from 'react-router-dom'
import { emailHref, navItems, profile } from '../data/site'

const pageLinks = navItems.filter((n) => n.id !== 'contact')

export function Footer() {
  return (
    <footer className="overflow-hidden bg-navy text-ivory">
      <div className="container-page flex flex-col gap-10 pt-20 lg:pt-24">
        <div className="flex flex-col gap-12 pb-10 lg:flex-row lg:items-start lg:justify-between">
          <p className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[0.96] font-bold tracking-[-0.035em] uppercase">
            UI/UX designer crafting
            <br />
            <span className="serif-accent text-coral">thoughtful</span> digital experiences.
          </p>

          <div className="grid grid-cols-2 gap-x-10 gap-y-10 sm:flex sm:gap-[72px]">
            <div className="col-span-2 flex flex-col gap-3">
              <p className="label text-coral">Contact</p>
              <a href={emailHref} target="_blank" rel="noreferrer" className="text-[17px] leading-[1.5] hover:text-coral">
                {profile.email}
              </a>
              <p className="text-[17px] leading-[1.5]">{profile.location}</p>
            </div>
            <div className="flex flex-col gap-3">
              <p className="label text-coral">Pages</p>
              {pageLinks.map((item) => (
                <Link key={item.id} to={{ pathname: '/', hash: `#${item.id}` }} className="text-[17px] leading-[1.5] hover:text-coral">
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <p className="label text-coral">Social</p>
              <a href={profile.linkedin.href} target="_blank" rel="noreferrer" className="text-[17px] leading-[1.5] hover:text-coral">
                LinkedIn ↗
              </a>
              <a href={profile.instagram.href} target="_blank" rel="noreferrer" className="text-[17px] leading-[1.5] hover:text-coral">
                Instagram ↗
              </a>
            </div>
          </div>
        </div>

        <div className="h-px bg-ivory opacity-25" />

        <div className="label flex flex-wrap items-start justify-between gap-4">
          <p>© 2026 {profile.fullName}</p>
          <Link to="/#top" className="hover:text-coral">
            Back to top ↑
          </Link>
        </div>

        {/* Wordmark, cropped by the bottom edge of the page */}
        <div className="-mx-1 h-[0.67em] overflow-hidden text-[clamp(5rem,18.6vw,16.75rem)]" aria-hidden="true">
          <p className="font-display leading-[0.88] font-bold tracking-[-0.05em] whitespace-nowrap text-cobalt">SAY HELLO</p>
        </div>
      </div>
    </footer>
  )
}
