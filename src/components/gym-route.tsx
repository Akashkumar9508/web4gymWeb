import { useRef, useState, type MouseEvent, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { BrandLogo } from '@/components/brand-logo'
import { useSiteConfig } from '@/lib/site-config-context'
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
  const { config } = useSiteConfig()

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
    <header
      className={menuOpen ? 'site-header site-header--open' : 'site-header'}
      ref={headerRef}
    >
      {isHome ? (
        <a
          className="brand"
          href="#top"
          aria-label={`${config.brand.name} home`}
          onClick={handleTopClick}
        >
          <BrandLogo />
        </a>
      ) : (
        <Link className="brand" to="/" aria-label={`${config.brand.name} home`}>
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
        {config.navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`)
          return (
            <Link
              key={item.href}
              to={item.href}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          )
        })}
        <Link className="nav-cta" to="/contact" onClick={() => setMenuOpen(false)}>
          {config.headerCtaLabel} <span>↗</span>
        </Link>
      </nav>
    </header>
  )
}

export function SiteFooter({ isHome = false }: { isHome?: boolean }) {
  const { config } = useSiteConfig()
  const { brand, contact, footerUtilityLinks } = config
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
          {footerUtilityLinks.map((item) => (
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
  image,
  ctaLabel = 'Start your journey',
  ctaTo = '/contact',
}: {
  eyebrow: string
  title: string
  emphasis: string
  copy: string
  image?: string
  ctaLabel?: string
  ctaTo?: string
}) {
  const { config } = useSiteConfig()
  const resolvedImage = image || config.images.interior

  return (
    <section className="hero route-hero section-dark">
      <div className="hero-image" style={{ backgroundImage: `url(${resolvedImage})` }} />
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
          <Link className="button button-primary" to={ctaTo}>
            {ctaLabel} <span>↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export function RouteLayout({
  children,
  deferGalleryReveal = false,
  ready = true,
  animationKey = 'default',
}: {
  children: ReactNode
  deferGalleryReveal?: boolean
  ready?: boolean
  animationKey?: string | number
}) {
  const mainRef = useRef<HTMLElement>(null)
  const { refreshScroll } = useSmoothScroll()

  useGSAP(
    (_context, contextSafe) => {
      if (!ready) return

      const mmHero = animateHeroEntrance(mainRef.current)
      const mmReveals = animateSectionReveals(mainRef.current, {
        includeGallery: !deferGalleryReveal,
      })
      const mmParallax = animateParallaxMedia(mainRef.current)
      const mmButtons = attachButtonAnimations(mainRef.current, contextSafe)
      refreshScroll()

      return () => {
        mmHero?.revert()
        mmReveals?.revert()
        mmParallax?.revert()
        mmButtons?.revert()
      }
    },
    {
      scope: mainRef,
      dependencies: [ready, animationKey, deferGalleryReveal],
      revertOnUpdate: true,
    },
  )

  return (
    <>
      <SiteHeader />
      <main ref={mainRef}>{children}</main>
      <SiteFooter />
    </>
  )
}
