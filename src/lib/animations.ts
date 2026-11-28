import { gsap, MOTION_QUERIES, ScrollTrigger } from '@/lib/gsap'

interface EntranceOptions {
  delay?: number
}

/**
 * Staggers navbar brand, desktop links, and CTA button on mount using GPU-only transforms.
 */
export function animateNavbarEntrance(
  scope: HTMLElement | null,
  { delay = 0 }: EntranceOptions = {},
) {
  if (!scope) return

  const mm = gsap.matchMedia()

  mm.add(
    {
      isDesktop: MOTION_QUERIES.navDesktop,
      isMobile: MOTION_QUERIES.navMobile,
      reduceMotion: MOTION_QUERIES.reduceMotion,
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions ?? {}
      const brand = scope.querySelector('.brand')
      const desktopItems = gsap.utils.toArray<HTMLElement>(
        '.nav a:not(.nav-cta), .nav .nav-cta',
        scope,
      )
      const menuToggle = scope.querySelector('.menu-toggle')

      if (reduceMotion) {
        gsap.set([brand, menuToggle, ...desktopItems].filter(Boolean), {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          clearProps: 'transform,opacity,visibility',
        })
        return
      }

      const tl = gsap.timeline({
        delay,
        defaults: { duration: 0.55, ease: 'power3.out' },
      })

      if (brand) {
        tl.fromTo(
          brand,
          { autoAlpha: 0, y: -12 },
          { autoAlpha: 1, y: 0, clearProps: 'transform' },
          0,
        )
      }

      if (isDesktop && desktopItems.length) {
        tl.fromTo(
          desktopItems,
          { autoAlpha: 0, y: -12 },
          {
            autoAlpha: 1,
            y: 0,
            stagger: 0.06,
            clearProps: 'transform',
          },
          0.08,
        )
      } else if (!isDesktop && menuToggle) {
        tl.fromTo(
          menuToggle,
          { autoAlpha: 0, y: -10 },
          { autoAlpha: 1, y: 0, clearProps: 'transform' },
          0.08,
        )
      }
    },
    scope,
  )

  return mm
}

/**
 * Staggers mobile drawer links smoothly whenever the mobile menu opens.
 */
export function animateMobileMenu(scope: HTMLElement | null, isOpen: boolean) {
  if (!scope || !isOpen) return

  const mm = gsap.matchMedia()

  mm.add(
    {
      isMobile: MOTION_QUERIES.navMobile,
      reduceMotion: MOTION_QUERIES.reduceMotion,
    },
    (context) => {
      const { isMobile, reduceMotion } = context.conditions ?? {}
      if (!isMobile) return

      const links = gsap.utils.toArray<HTMLElement>('.nav.nav--open a', scope)
      if (!links.length) return

      if (reduceMotion) {
        gsap.set(links, { autoAlpha: 1, x: 0, clearProps: 'transform,opacity,visibility' })
        return
      }

      gsap.fromTo(
        links,
        { autoAlpha: 0, x: -16 },
        {
          autoAlpha: 1,
          x: 0,
          duration: 0.4,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      )
    },
    scope,
  )

  return mm
}

/**
 * Animates a hero banner's typography, staggered buttons, and background framing cleanly.
 * Automatically exposes all elements immediately when prefers-reduced-motion matches.
 */
export function animateHeroEntrance(
  scope: HTMLElement | null,
  { delay = 0 }: EntranceOptions = {},
) {
  if (!scope) return

  const mm = gsap.matchMedia()

  mm.add(
    {
      isDesktop: MOTION_QUERIES.navDesktop,
      isMobile: MOTION_QUERIES.navMobile,
      reduceMotion: MOTION_QUERIES.reduceMotion,
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions ?? {}
      const textTargets = scope.querySelectorAll(
        '.hero .eyebrow, .hero h1, .hero-copy, .breadcrumbs, .detail-meta-tags, .detail-summary h1, .detail-price-hero, .detail-lead',
      )
      const heroButtons = scope.querySelectorAll(
        '.hero-actions .button, .hero-actions .text-link',
      )
      const heroFooter = scope.querySelector('.hero-footer')
      const heroImage = scope.querySelector('.hero-image')

      if (reduceMotion) {
        gsap.set([...textTargets, ...heroButtons, heroFooter].filter(Boolean), {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          clearProps: 'transform,opacity,visibility',
        })
        if (heroImage) {
          gsap.set(heroImage, { scale: 1.02, clearProps: 'transform' })
        }
        return
      }

      const tl = gsap.timeline({
        delay,
        defaults: {
          duration: isDesktop ? 0.8 : 0.6,
          ease: 'power3.out',
        },
      })

      if (heroImage && isDesktop) {
        tl.fromTo(
          heroImage,
          { scale: 1.1 },
          { scale: 1.02, duration: 1.35, ease: 'power2.out' },
          0,
        )
      }

      if (textTargets.length) {
        tl.fromTo(
          textTargets,
          { autoAlpha: 0, y: isDesktop ? 26 : 16 },
          {
            autoAlpha: 1,
            y: 0,
            stagger: isDesktop ? 0.085 : 0.055,
            clearProps: 'transform',
          },
          0.06,
        )
      }

      if (heroButtons.length) {
        tl.fromTo(
          heroButtons,
          { autoAlpha: 0, y: 18, scale: 0.96 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          '<0.14',
        )
      }

      if (heroFooter) {
        tl.fromTo(
          heroFooter,
          { autoAlpha: 0, y: 12 },
          { autoAlpha: 1, y: 0, duration: 0.55, clearProps: 'transform' },
          '<0.1',
        )
      }
    },
    scope,
  )

  return mm
}

/**
 * Applies staggered ScrollTrigger reveals for editorial headings, copy, buttons,
 * cards, program rows, stats, gallery items, and testimonials inside a scoped container.
 */
export function animateSectionReveals(
  scope: HTMLElement | null,
  { includeGallery = true }: { includeGallery?: boolean } = {},
) {
  if (!scope) return

  const mm = gsap.matchMedia()

  mm.add(
    {
      isDesktop: MOTION_QUERIES.navDesktop,
      isMobile: MOTION_QUERIES.navMobile,
      reduceMotion: MOTION_QUERIES.reduceMotion,
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions ?? {}

      const textTargets = gsap.utils.toArray<HTMLElement>(
        '.intro .section-tag, .intro h2, .intro .lead, .intro .button, .intro .text-link, ' +
          '.experience .section-tag, .experience .section-heading h2, .experience .section-heading > p, ' +
          '.equipment .section-tag, .equipment h2, .equipment-copy > p, .equipment .button, ' +
          '.programs .section-tag, .programs .section-heading h2, .programs .section-heading > p, ' +
          '.memberships .section-tag, .memberships .section-heading h2, .memberships .section-heading > p, .billing-toggle, .memberships-footer, ' +
          '.comparison-section .section-tag, .comparison-section .section-heading h2, .comparison-section .section-heading > p, .comparison-wrap, ' +
          '.equipment-catalog .section-tag, .equipment-catalog .section-heading h2, .equipment-catalog .filters button, ' +
          '.detail-body .section-tag, .detail-panel h2, ' +
          '.faq-section .section-tag, .faq-section .section-heading h2, .faq-section .section-heading > p, ' +
          '.legal-section .section-tag, .legal-section h2, .legal-notice, ' +
          '.stats-section .section-tag, .stats-section h2, .stats-notice, ' +
          '.gallery .section-tag, .gallery .section-heading h2, .gallery .filters button, .gallery-actions, ' +
          '.quote-mark, .quote blockquote, .quote p, .quote-dots, ' +
          '.contact .section-tag, .contact h2, .contact-content > p, .contact-actions .button, .contact-details, .contact-form, ' +
          '.contact-map-section .section-tag, .contact-map-section h2',
        scope,
      )

      const cardSelectors = [
        '.feature-card',
        '.membership-card',
        '.equipment-card',
        '.program-card',
        '.detail-panel',
        '.stat-card',
        '.faq-item',
        '.legal-block',
        '.program-list a',
        '.equipment-image',
        '.contact-map-shell',
        ...(includeGallery ? ['.gallery-item'] : []),
      ].join(', ')

      const cardTargets = gsap.utils.toArray<HTMLElement>(cardSelectors, scope)

      if (reduceMotion) {
        gsap.set([...textTargets, ...cardTargets], {
          autoAlpha: 1,
          y: 0,
          clearProps: 'transform,opacity,visibility',
        })
        return
      }

      if (textTargets.length) {
        gsap.set(textTargets, { autoAlpha: 0, y: isDesktop ? 24 : 16 })

        ScrollTrigger.batch(textTargets, {
          start: 'top 88%',
          once: true,
          interval: 0.08,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: isDesktop ? 0.72 : 0.55,
              stagger: isDesktop ? 0.055 : 0.04,
              ease: 'power3.out',
              overwrite: 'auto',
              clearProps: 'transform',
            })
          },
          onLeave: (batch) => {
            gsap.set(batch, { autoAlpha: 1, y: 0, overwrite: 'auto', clearProps: 'transform' })
          },
        })
      }

      if (cardTargets.length) {
        gsap.set(cardTargets, { autoAlpha: 0, y: isDesktop ? 30 : 18 })

        ScrollTrigger.batch(cardTargets, {
          start: 'top 86%',
          once: true,
          interval: 0.08,
          onEnter: (batch) => {
            gsap.to(batch, {
              autoAlpha: 1,
              y: 0,
              duration: isDesktop ? 0.78 : 0.58,
              stagger: isDesktop ? 0.09 : 0.055,
              ease: 'power3.out',
              overwrite: 'auto',
              clearProps: 'transform',
            })
          },
          onLeave: (batch) => {
            gsap.set(batch, { autoAlpha: 1, y: 0, overwrite: 'auto', clearProps: 'transform' })
          },
        })
      }
    },
    scope,
  )

  return mm
}

const boundButtons = new WeakSet<HTMLElement>()

/**
 * Attaches smooth GPU-composited hover lift, press recoil, and arrow nudge
 * animations to buttons and action links on fine-pointer devices.
 */
export function attachButtonAnimations(
  scope: HTMLElement | null,
  contextSafe?: <T extends (...args: never[]) => void>(fn: T) => T,
) {
  if (!scope) return

  const wrap = contextSafe ?? (<T extends (...args: never[]) => void>(fn: T) => fn)
  const mm = gsap.matchMedia()

  mm.add(
    {
      canHover: MOTION_QUERIES.canHover,
      reduceMotion: MOTION_QUERIES.reduceMotion,
    },
    (context) => {
      const { canHover, reduceMotion } = context.conditions ?? {}
      if (!canHover || reduceMotion) return

      const buttons = gsap.utils.toArray<HTMLElement>(
        '.button, .nav-cta, .text-link, .theme-switcher-trigger',
        scope,
      )
      if (!buttons.length) return

      const cleanups: Array<() => void> = []

      for (const btn of buttons) {
        if (boundButtons.has(btn)) continue
        boundButtons.add(btn)
        const arrow = btn.querySelector<HTMLElement>('span')
        const isDownArrow = arrow?.textContent?.trim() === '↓'
        const isTextLink = btn.classList.contains('text-link')

        const onEnter = wrap(() => {
          gsap.to(btn, {
            y: isTextLink ? 0 : -2,
            scale: isTextLink ? 1 : 1.02,
            duration: 0.25,
            ease: 'power2.out',
            overwrite: 'auto',
          })
          if (arrow) {
            gsap.to(arrow, {
              x: isDownArrow ? 0 : 4,
              y: isDownArrow ? 3 : -2,
              duration: 0.25,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          }
        })

        const onLeave = wrap(() => {
          gsap.to(btn, {
            y: 0,
            scale: 1,
            duration: 0.32,
            ease: 'power3.out',
            overwrite: 'auto',
          })
          if (arrow) {
            gsap.to(arrow, {
              x: 0,
              y: 0,
              duration: 0.3,
              ease: 'power3.out',
              overwrite: 'auto',
            })
          }
        })

        const onDown = wrap(() => {
          gsap.to(btn, {
            scale: isTextLink ? 0.98 : 0.97,
            y: 0,
            duration: 0.1,
            ease: 'power2.out',
            overwrite: 'auto',
          })
        })

        const onUp = wrap(() => {
          gsap.to(btn, {
            scale: isTextLink ? 1 : 1.02,
            y: isTextLink ? 0 : -2,
            duration: 0.22,
            ease: 'back.out(2)',
            overwrite: 'auto',
          })
        })

        btn.addEventListener('pointerenter', onEnter)
        btn.addEventListener('pointerleave', onLeave)
        btn.addEventListener('pointerdown', onDown)
        btn.addEventListener('pointerup', onUp)

        cleanups.push(() => {
          boundButtons.delete(btn)
          btn.removeEventListener('pointerenter', onEnter)
          btn.removeEventListener('pointerleave', onLeave)
          btn.removeEventListener('pointerdown', onDown)
          btn.removeEventListener('pointerup', onUp)
        })
      }

      return () => {
        for (const cleanup of cleanups) cleanup()
      }
    },
    scope,
  )

  return mm
}

/**
 * Staggers theme preset options smoothly when the Theme Switcher popover opens.
 */
export function animateThemePanel(scope: HTMLElement | null) {
  if (!scope) return

  const mm = gsap.matchMedia()

  mm.add(
    { reduceMotion: MOTION_QUERIES.reduceMotion },
    (context) => {
      const { reduceMotion } = context.conditions ?? {}
      const options = gsap.utils.toArray<HTMLElement>('.theme-option', scope)

      if (reduceMotion) {
        gsap.set([scope, ...options], {
          autoAlpha: 1,
          y: 0,
          clearProps: 'transform,opacity,visibility',
        })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo(
        scope,
        { autoAlpha: 0, y: 12, scale: 0.97 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.28, clearProps: 'transform' },
        0,
      )
      if (options.length) {
        tl.fromTo(
          options,
          { autoAlpha: 0, x: -10 },
          { autoAlpha: 1, x: 0, duration: 0.28, stagger: 0.04, clearProps: 'transform' },
          0.06,
        )
      }
    },
    scope,
  )

  return mm
}

/**
 * Applies selective compositor-only parallax to large editorial photography on desktop.
 * Disabled on mobile viewports and reduced-motion preferences for smooth scrolling.
 */
export function animateParallaxMedia(scope: HTMLElement | null) {
  if (!scope) return

  const mm = gsap.matchMedia()

  mm.add(
    {
      isDesktop: MOTION_QUERIES.isDesktop,
      reduceMotion: MOTION_QUERIES.reduceMotion,
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions ?? {}
      if (!isDesktop || reduceMotion) return

      const heroSection = scope.querySelector<HTMLElement>('.hero')
      const heroImage = scope.querySelector<HTMLElement>('.hero-image')
      if (heroSection && heroImage) {
        gsap.to(heroImage, {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroSection,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        })
      }

      const equipmentWrap = scope.querySelector<HTMLElement>('.equipment-image')
      const equipmentImg = equipmentWrap?.querySelector<HTMLElement>('img')
      if (equipmentWrap && equipmentImg) {
        gsap.fromTo(
          equipmentImg,
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: equipmentWrap,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        )
      }

      const contactSection = scope.querySelector<HTMLElement>('.contact')
      const contactMedia = contactSection?.querySelector<HTMLElement>('.contact-media')
      if (contactSection && contactMedia) {
        gsap.fromTo(
          contactMedia,
          { yPercent: -5, scale: 1.1 },
          {
            yPercent: 5,
            scale: 1.1,
            ease: 'none',
            scrollTrigger: {
              trigger: contactSection,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        )
      }
    },
    scope,
  )

  return mm
}

/**
 * Re-animates filtered cards or gallery items cleanly on category/filter interaction.
 */
export function animateFilteredItems(
  scope: HTMLElement | null,
  selector = '.gallery-item',
) {
  if (!scope) return

  const mm = gsap.matchMedia()

  mm.add(
    {
      isDesktop: MOTION_QUERIES.isDesktop,
      isMobile: MOTION_QUERIES.isMobile,
      reduceMotion: MOTION_QUERIES.reduceMotion,
    },
    (context) => {
      const { isDesktop, reduceMotion } = context.conditions ?? {}
      const items = gsap.utils.toArray<HTMLElement>(selector, scope)
      if (!items.length) return

      if (reduceMotion) {
        gsap.set(items, { autoAlpha: 1, y: 0, clearProps: 'transform,opacity,visibility' })
        return
      }

      gsap.fromTo(
        items,
        { autoAlpha: 0, y: isDesktop ? 16 : 10 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.42,
          stagger: Math.min(0.045, 0.3 / Math.max(items.length, 1)),
          ease: 'power2.out',
          clearProps: 'transform',
        },
      )
    },
    scope,
  )

  return mm
}

/**
 * Re-animates filtered gallery items cleanly on user category interaction.
 */
export function animateFilteredGallery(scope: HTMLElement | null) {
  return animateFilteredItems(scope, '.gallery-item')
}
