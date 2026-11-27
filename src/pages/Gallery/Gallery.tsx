import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState, ErrorState, LoadingState } from '@/components/data-state'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { animateFilteredGallery } from '@/lib/animations'
import { useGSAP } from '@/lib/gsap'
import { useSiteConfig } from '@/lib/site-config-context'
import { useSmoothScroll } from '@/lib/smooth-scroll'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { GALLERY_CATEGORIES, galleryService } from '@/services/galleryService'

export default function Gallery() {
  const { config } = useSiteConfig()
  usePageMeta(
    config.pageMeta.gallery.title,
    config.pageMeta.gallery.description,
    config.seo.keywords,
  )

  const [filter, setFilter] = useState<string>('All')
  const [hasFiltered, setHasFiltered] = useState(false)
  const [activeImage, setActiveImage] = useState<number | null>(null)
  const galleryGridRef = useRef<HTMLDivElement>(null)

  const { stop, start, refreshScroll } = useSmoothScroll()
  const { data: gallery, loading, error, reload } = useAsyncData(
    () => galleryService.getAll(),
    [],
  )

  const visibleGallery = useMemo(() => {
    if (!gallery) return []
    return filter === 'All' ? gallery : gallery.filter((item) => item.category === filter)
  }, [filter, gallery])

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

  function handleFilterSelect(item: string) {
    setHasFiltered(true)
    setFilter(item)
  }

  return (
    <RouteLayout
      ready={!loading}
      animationKey={loading ? 'loading' : 'loaded'}
      deferGalleryReveal={hasFiltered}
    >
      <RouteHero
        eyebrow={`Inside ${config.brand.name}`}
        title="See it for"
        emphasis="yourself."
        copy="Explore gym interiors, equipment stations, workout sessions, coaches, community events, and sample progress highlights."
        image={config.images.galleryHero}
      />

      {loading && <LoadingState label="Loading gallery..." />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && gallery && (
        <section className="gallery section-light">
          <div className="section-heading">
            <div>
              <div className="section-tag">01 / The gallery</div>
              <h2>
                Built to be
                <br />
                <em>experienced.</em>
              </h2>
            </div>
            <div>
              <div className="filters" role="group" aria-label="Filter gallery by category">
                {GALLERY_CATEGORIES.map((item) => (
                  <button
                    type="button"
                    key={item}
                    aria-pressed={filter === item}
                    className={filter === item ? 'filter-active' : ''}
                    onClick={() => handleFilterSelect(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <div className="gallery-actions">
                <Link className="text-link text-link--dark" to="/contact">
                  Schedule a visit <span>↗</span>
                </Link>
              </div>
            </div>
          </div>

          {visibleGallery.length === 0 ? (
            <EmptyState
              title="No photos in this category"
              description="Try another gallery category or reset to view all studio photography."
              actionLabel="View all photos"
              onAction={() => handleFilterSelect('All')}
            />
          ) : (
            <div className="gallery-grid" ref={galleryGridRef}>
              {visibleGallery.map((item, index) => (
                <button
                  type="button"
                  className={`gallery-item gallery-item--${index % 3}`}
                  key={item.id}
                  onClick={() => setActiveImage(gallery.indexOf(item))}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={900}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                  <span>
                    {item.label} <b>↗</b>
                  </span>
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {activeImage !== null && gallery && gallery[activeImage] && (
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
    </RouteLayout>
  )
}
