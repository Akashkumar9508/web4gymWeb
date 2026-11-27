import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SiteFooter, SiteHeader } from '@/components/gym-route'
import { getWhatsAppHref } from '@/data/gymConfig'
import {
  animateFilteredGallery,
  animateHeroEntrance,
  animateParallaxMedia,
  animateSectionReveals,
  attachButtonAnimations,
} from '@/lib/animations'
import { gsap, MOTION_QUERIES, useGSAP } from '@/lib/gsap'
import { useSiteConfig } from '@/lib/site-config-context'
import { useSmoothScroll } from '@/lib/smooth-scroll'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { GALLERY_CATEGORIES, galleryService } from '@/services/galleryService'
import { plansService } from '@/services/plansService'
import { programsService } from '@/services/programsService'
import { testimonialsService } from '@/services/testimonialsService'

export default function HomePage() {
  const { config } = useSiteConfig()
  const { brand, contact, home, images, pageMeta, seo } = config
  usePageMeta(pageMeta.home.title, pageMeta.home.description, seo.keywords)

  const [loaded, setLoaded] = useState(false)
  const [filter, setFilter] = useState<string>('All')
  const [hasFiltered, setHasFiltered] = useState(false)
  const [activeImage, setActiveImage] = useState<number | null>(null)
  const [quote, setQuote] = useState(0)

  const pageRef = useRef<HTMLElement>(null)
  const galleryGridRef = useRef<HTMLDivElement>(null)
  const quoteRef = useRef<HTMLElement>(null)

  const { scrollTo, stop, start, refreshScroll } = useSmoothScroll()

  const { data, loading } = useAsyncData(async () => {
    const [programs, memberships, gallery, testimonials] = await Promise.all([
      programsService.getAll(),
      plansService.getAll(),
      galleryService.getAll(),
      testimonialsService.getAll(),
    ])
    return {
      programs: programs.slice(0, 3),
      memberships,
      gallery: gallery.slice(0, 6),
      testimonials,
    }
  }, [])

  const programs = data?.programs ?? []
  const memberships = data?.memberships ?? []
  const gallery = data?.gallery ?? []
  const testimonials = data?.testimonials ?? []

  const visibleGallery = useMemo(
    () => (filter === 'All' ? gallery : gallery.filter((item) => item.category === filter)),
    [filter, gallery],
  )

  useEffect(() => {
    const reduceMotion = window.matchMedia(MOTION_QUERIES.reduceMotion).matches
    const timer = window.setTimeout(() => setLoaded(true), reduceMotion ? 0 : 280)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!testimonials.length) return
    const timer = window.setInterval(
      () => setQuote((current) => (current + 1) % testimonials.length),
      6500,
    )
    return () => window.clearInterval(timer)
  }, [testimonials.length])

  useEffect(() => {
    document.body.style.overflow = activeImage !== null ? 'hidden' : ''
    if (activeImage !== null) {
      stop()
    } else {
      start()
    }

    if (activeImage === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveImage(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeImage, start, stop])

  useGSAP(
    (_context, contextSafe) => {
      if (loading) return
      const reduceMotion = window.matchMedia(MOTION_QUERIES.reduceMotion).matches
      const mmHero = animateHeroEntrance(pageRef.current, { delay: reduceMotion ? 0 : 0.22 })
      const mmReveals = animateSectionReveals(pageRef.current)
      const mmParallax = animateParallaxMedia(pageRef.current)
      const mmButtons = attachButtonAnimations(pageRef.current, contextSafe)
      refreshScroll()

      return () => {
        mmHero?.revert()
        mmReveals?.revert()
        mmParallax?.revert()
        mmButtons?.revert()
      }
    },
    { scope: pageRef, dependencies: [loading], revertOnUpdate: true },
  )

  useGSAP(
    () => {
      if (!hasFiltered || loading) return
      const mmGallery = animateFilteredGallery(galleryGridRef.current)
      refreshScroll()
      return () => {
        mmGallery?.revert()
      }
    },
    { scope: galleryGridRef, dependencies: [filter, hasFiltered, loading], revertOnUpdate: true },
  )

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia(MOTION_QUERIES.reduceMotion).matches
      if (reduceMotion || !quoteRef.current || !testimonials.length) return

      const quoteNodes = quoteRef.current.querySelectorAll('blockquote, p')
      gsap.fromTo(
        quoteNodes,
        { autoAlpha: 0, y: 12 },
        { autoAlpha: 1, y: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'transform' },
      )
    },
    { scope: quoteRef, dependencies: [quote, testimonials.length], revertOnUpdate: true },
  )

  function handleFilterSelect(item: string) {
    setHasFiltered(true)
    setFilter(item)
  }

  return (
    <>
      <div className={`preloader ${loaded ? 'preloader--done' : ''}`} aria-hidden="true">
        <span>{brand.monogram}</span>
        <i />
      </div>

      <SiteHeader isHome />

      <main id="top" ref={pageRef}>
        <section className="hero section-dark">
          <div className="hero-image" style={{ backgroundImage: `url(${images.hero})` }} />
          <div className="hero-overlay" />
          <div className="hero-content">
            <p className="eyebrow">{home.hero.eyebrow}</p>
            <h1>
              {home.hero.titleLine1}
              <br />
              <em>{home.hero.titleEmphasis}</em> {home.hero.titleLine2}
            </h1>
            <p className="hero-copy">{home.hero.copy}</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/contact">
                {home.hero.primaryCta} <span>↗</span>
              </Link>
              <a
                className="text-link"
                href="#experience"
                onClick={(event) => {
                  event.preventDefault()
                  scrollTo('#experience')
                }}
              >
                {home.hero.secondaryCta} <span>↓</span>
              </a>
            </div>
          </div>
          <div className="hero-footer">
            <span>{home.hero.footerStep}</span>
            <span>{home.hero.footerPrompt}</span>
            <span className="hero-line" />
          </div>
        </section>

        <section id="about" className="intro section-light">
          <div className="section-tag">{home.intro.tag}</div>
          <div className="intro-grid">
            <h2>
              {home.intro.headingLine1}
              <br />
              <span>{home.intro.headingHighlight}</span>
            </h2>
            <div>
              <p className="lead">{home.intro.copy}</p>
              <Link className="text-link text-link--dark" to="/programs">
                {home.intro.cta} <span>↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="experience" className="experience section-dark">
          <div className="section-heading">
            <div>
              <div className="section-tag">{home.experience.tag}</div>
              <h2>
                {home.experience.headingLine1} <em>{home.experience.headingEmphasis}</em>
              </h2>
            </div>
            <p>{home.experience.copy}</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card feature-card--large">
              <img
                src={images.interior}
                alt={home.experience.card1.alt}
                loading="lazy"
                decoding="async"
              />
              <div>
                <span>{home.experience.card1.number}</span>
                <h3>{home.experience.card1.title}</h3>
                <p>{home.experience.card1.text}</p>
              </div>
            </article>
            <article className="feature-card">
              <img
                src={images.cardio}
                alt={home.experience.card2.alt}
                loading="lazy"
                decoding="async"
              />
              <div>
                <span>{home.experience.card2.number}</span>
                <h3>{home.experience.card2.title}</h3>
                <p>{home.experience.card2.text}</p>
              </div>
            </article>
            <article className="feature-card feature-card--accent">
              <div>
                <div className="accent-number">{home.experience.accentCard.statValue}</div>
                <h3>{home.experience.accentCard.title}</h3>
                <p>{home.experience.accentCard.text}</p>
              </div>
              <Link className="text-link" to="/facilities">
                {home.experience.accentCard.cta} <span>↗</span>
              </Link>
            </article>
          </div>
        </section>

        <section className="equipment section-light">
          <div className="equipment-copy">
            <div className="section-tag">{home.equipment.tag}</div>
            <h2>
              {home.equipment.headingLine1}
              <br />
              <span>{home.equipment.headingHighlight}</span>
            </h2>
            <p>{home.equipment.copy}</p>
            <Link className="button button-dark" to="/equipment">
              {home.equipment.cta} <span>↗</span>
            </Link>
          </div>
          <div className="equipment-image">
            <img
              src={images.detail}
              alt={home.equipment.imageAlt}
              loading="lazy"
              decoding="async"
            />
            <div className="image-caption">
              {home.equipment.captionLine1}
              <br />
              {home.equipment.captionLine2}
            </div>
          </div>
        </section>

        <section id="programs" className="programs section-brand">
          <div className="section-heading">
            <div>
              <div className="section-tag">{home.programsSection.tag}</div>
              <h2>
                {home.programsSection.headingLine1} <em>{home.programsSection.headingEmphasis}</em>
              </h2>
            </div>
            <p>{home.programsSection.copy}</p>
          </div>
          <div className="program-list">
            {programs.map((program, index) => (
              <Link key={program.id} to={`/programs/${program.slug}`}>
                <article>
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{program.name}</h3>
                    <p>{program.shortDescription}</p>
                  </div>
                  <b>↗</b>
                </article>
              </Link>
            ))}
          </div>
        </section>

        <section id="memberships" className="memberships section-dark">
          <div className="section-heading">
            <div>
              <div className="section-tag">{home.membershipsSection.tag}</div>
              <h2>
                {home.membershipsSection.headingLine1}{' '}
                <em>{home.membershipsSection.headingEmphasis}</em>
              </h2>
            </div>
            <p>{home.membershipsSection.copy}</p>
          </div>
          <div className="membership-grid">
            {memberships.map((plan) => (
              <article
                key={plan.id}
                className={`membership-card ${plan.highlighted ? 'membership-card--featured' : ''}`}
              >
                <div>
                  <span className="membership-badge">{plan.badge}</span>
                  <h3>{plan.name}</h3>
                  <p className="membership-price">{plan.price}</p>
                  <p className="membership-desc">{plan.shortDescription}</p>
                </div>
                <div className="plan-card-actions">
                  <Link className="button button-primary" to={`/plans/${plan.slug}`}>
                    View Details <span>↗</span>
                  </Link>
                  <Link
                    className="button button-outline"
                    to={`/contact?plan=${encodeURIComponent(plan.tier)}`}
                  >
                    Choose {plan.tier} <span>↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="memberships-footer">
            <p className="memberships-note">
              Not sure which tier fits your routine? Compare full inclusions and read our trial FAQ.
            </p>
            <Link className="text-link" to="/plans">
              {home.membershipsSection.cta} <span>↗</span>
            </Link>
          </div>
        </section>

        <section id="gallery" className="gallery section-light">
          <div className="section-heading">
            <div>
              <div className="section-tag">{home.gallerySection.tag}</div>
              <h2>
                {home.gallerySection.headingLine1} <em>{home.gallerySection.headingEmphasis}</em>
              </h2>
            </div>
            <div className="filters">
              {GALLERY_CATEGORIES.slice(0, 5).map((item) => (
                <button
                  type="button"
                  key={item}
                  className={filter === item ? 'filter-active' : ''}
                  onClick={() => handleFilterSelect(item)}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="gallery-grid" ref={galleryGridRef}>
            {visibleGallery.map((item, index) => (
              <button
                type="button"
                className={`gallery-item gallery-item--${index % 3}`}
                key={item.id}
                onClick={() => setActiveImage(gallery.indexOf(item))}
              >
                <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
                <span>
                  {item.label} <b>↗</b>
                </span>
              </button>
            ))}
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className="quote section-dark" ref={quoteRef}>
            <div className="quote-mark">“</div>
            <blockquote>{testimonials[quote]?.quote}</blockquote>
            <p>
              {testimonials[quote]?.author} <span>— {testimonials[quote]?.role}</span>
            </p>
            <div className="quote-dots">
              {testimonials.map((_, index) => (
                <button
                  type="button"
                  key={index}
                  aria-label={`Show testimonial ${index + 1}`}
                  className={index === quote ? 'dot-active' : ''}
                  onClick={() => setQuote(index)}
                />
              ))}
            </div>
          </section>
        )}

        <section className="contact">
          <div className="contact-image">
            <img
              src={images.contactSplit}
              alt="Strength athlete preparing for a lift inside the gym"
              className="contact-media"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="contact-content">
            <div className="section-tag">{home.contactSection.tag}</div>
            <h2>
              {home.contactSection.headingLine1}
              <br />
              <em>{home.contactSection.headingEmphasis}</em>
            </h2>
            <p>{home.contactSection.copy}</p>
            <div className="contact-actions">
              <Link className="button button-primary" to="/contact">
                {home.contactSection.cta} <span>↗</span>
              </Link>
              <a
                className="button button-outline"
                href={getWhatsAppHref(undefined, config)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.whatsappLabel} <span>↗</span>
              </a>
            </div>
            <div className="contact-details">
              <p>
                <small>Address</small>
                {contact.addressLine1}
                <br />
                {contact.addressLine2}
                <br />
                <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer">
                  {contact.mapsLabel} ↗
                </a>
              </p>
              <p>
                <small>Phone</small>
                <Link to="/contact">{contact.phone}</Link>
              </p>
              <p>
                <small>Email</small>
                <a href={contact.emailHref}>{contact.email}</a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter isHome />

      {activeImage !== null && gallery[activeImage] && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setActiveImage(null)}
            aria-label="Close image preview"
          >
            ×
          </button>
          <figure className="lightbox-figure" onClick={(event) => event.stopPropagation()}>
            <img src={gallery[activeImage].src} alt={gallery[activeImage].alt} />
            <figcaption className="lightbox-caption">
              <span>{gallery[activeImage].category}</span>
              <strong>{gallery[activeImage].label}</strong>
              <p>{gallery[activeImage].description}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
