import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandLogo } from '@/components/brand-logo'
import { siteConfig } from '@/config/site-config'
import {
  animateHeroEntrance,
  animateMobileMenu,
  animateNavbarEntrance,
  animateParallaxMedia,
  animateSectionReveals,
  attachButtonAnimations,
} from '@/lib/animations'
import { MOTION_QUERIES, useGSAP } from '@/lib/gsap'
import { useSmoothScroll } from '@/lib/smooth-scroll'

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const { pathname } = useLocation()
  const { scrollTo } = useSmoothScroll()

  useGSAP(
    (_context, contextSafe) => {
      const reduceMotion = window.matchMedia(MOTION_QUERIES.reduceMotion).matches
      const delay = reduceMotion ? 0 : isHome ? 0.22 : 0.04
      const mmNav = animateNavbarEntrance(headerRef.current, { delay })
      const mmButtons = attachButtonAnimations(headerRef.current, contextSafe)

      return () => {
        mmNav?.revert()
        mmButtons?.revert()
      }
    },
    { scope: headerRef },
  )

  useGSAP(
    () => {
      const mmDrawer = animateMobileMenu(headerRef.current, menuOpen)
      return () => {
        mmDrawer?.revert()
      }
    },
    { scope: headerRef, dependencies: [menuOpen], revertOnUpdate: true },
  )

  function handleTopClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    setMenuOpen(false)
    scrollTo(0)
  }

  return (
    <header className="site-header" ref={headerRef}>
      {isHome ? (
        <a
          className="brand"
          href="#top"
          aria-label={`${siteConfig.brand.name} home`}
          onClick={handleTopClick}
        >
          <BrandLogo />
        </a>
      ) : (
        <Link className="brand" to="/" aria-label={`${siteConfig.brand.name} home`}>
          <BrandLogo />
        </Link>
      )}
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
      >
        <span />
        <span />
      </button>
      <nav className={menuOpen ? 'nav nav--open' : 'nav'}>
        {siteConfig.navItems.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            aria-current={pathname === item.href ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link className="nav-cta" to="/contact" onClick={() => setMenuOpen(false)}>
          {siteConfig.headerCtaLabel} <span>↗</span>
        </Link>
      </nav>
    </header>
  )
}

export function SiteFooter({ isHome = false }: { isHome?: boolean }) {
  const { brand, contact } = siteConfig
  const { scrollTo } = useSmoothScroll()

  function handleBackToTop(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    scrollTo(0)
  }

  return (
    <footer>
      {isHome ? (
        <a className="brand" href="#top" aria-label={`${brand.name} top`} onClick={handleBackToTop}>
          <BrandLogo />
        </a>
      ) : (
        <Link className="brand" to="/" aria-label={`${brand.name} home`}>
          <BrandLogo />
        </Link>
      )}

      <div className="footer-meta">
        <span>{brand.copyright}</span>
        <a href={contact.emailHref}>{contact.email}</a>
        <div className="footer-legal" aria-label="Legal and help links">
          {siteConfig.footerUtilityLinks.map((item) => (
            <Link key={item.href} to={item.href}>
              {item.label}
            </Link>
          ))}
        </div>
        <div className="footer-socials" aria-label="Sample social links">
          {contact.socials.map((social) => (
            <a key={social.label} href={social.href} aria-label={`${social.label} (Demo link)`}>
              {social.label}
            </a>
          ))}
        </div>
      </div>

      {isHome ? (
        <a href="#top" className="back-top" onClick={handleBackToTop}>
          Back to top ↑
        </a>
      ) : (
        <Link to="/contact" className="back-top">
          Start membership ↗
        </Link>
      )}
    </footer>
  )
}

export function RouteHero({
  eyebrow,
  title,
  emphasis,
  copy,
  image = siteConfig.images.interior,
}: {
  eyebrow: string
  title: string
  emphasis: string
  copy: string
  image?: string
}) {
  return (
    <section className="hero route-hero section-dark">
      <div className="hero-image" style={{ backgroundImage: `url(${image})` }} />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>
          {title}
          <br />
          <em>{emphasis}</em>
        </h1>
        <p className="hero-copy">{copy}</p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/contact">
            Start your journey <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export function RouteLayout({
  children,
  deferGalleryReveal = false,
}: {
  children: ReactNode
  deferGalleryReveal?: boolean
}) {
  const mainRef = useRef<HTMLElement>(null)

  useGSAP(
    (_context, contextSafe) => {
      const mmHero = animateHeroEntrance(mainRef.current)
      const mmReveals = animateSectionReveals(mainRef.current, {
        includeGallery: !deferGalleryReveal,
      })
      const mmParallax = animateParallaxMedia(mainRef.current)
      const mmButtons = attachButtonAnimations(mainRef.current, contextSafe)

      return () => {
        mmHero?.revert()
        mmReveals?.revert()
        mmParallax?.revert()
        mmButtons?.revert()
      }
    },
    { scope: mainRef },
  )

  return (
    <>
      <SiteHeader />
      <main ref={mainRef}>{children}</main>
      <SiteFooter />
    </>
  )
}
