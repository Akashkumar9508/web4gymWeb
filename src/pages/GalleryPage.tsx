import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { siteConfig } from '@/config/site-config'
import { animateFilteredGallery } from '@/lib/animations'
import { useGSAP } from '@/lib/gsap'
import { useSmoothScroll } from '@/lib/smooth-scroll'
import { usePageMeta } from '@/lib/use-page-meta'

export default function GalleryPage() {
  usePageMeta(siteConfig.pageMeta.gallery.title, siteConfig.pageMeta.gallery.description)

  const [filter, setFilter] = useState('all')
  const [hasFiltered, setHasFiltered] = useState(false)
  const [activeImage, setActiveImage] = useState<number | null>(null)
  const galleryGridRef = useRef<HTMLDivElement>(null)

  const { stop, start, refreshScroll } = useSmoothScroll()
  const { brand, gallery, images } = siteConfig

  const visibleGallery = useMemo(
    () => (filter === 'all' ? gallery : gallery.filter((item) => item.category === filter)),
    [filter, gallery],
  )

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
      if (!hasFiltered) return
      const mmGallery = animateFilteredGallery(galleryGridRef.current)
      refreshScroll()
      return () => {
        mmGallery?.revert()
      }
    },
    { scope: galleryGridRef, dependencies: [filter, hasFiltered], revertOnUpdate: true },
  )

  function handleFilterSelect(item: string) {
    setHasFiltered(true)
    setFilter(item)
  }

  return (
    <RouteLayout>
      <RouteHero
        eyebrow={`Inside ${brand.name}`}
        title="See it for"
        emphasis="yourself."
        copy="Explore the training floor, equipment stations, cardio studio, and workout atmosphere."
        image={images.galleryHero}
      />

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
            <div className="filters">
              {['all', 'space', 'strength', 'cardio', 'training'].map((item) => (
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
            <div className="gallery-actions">
              <Link className="text-link text-link--dark" to="/contact">
                Schedule a visit <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="gallery-grid" ref={galleryGridRef}>
          {visibleGallery.map((item, index) => (
            <button
              type="button"
              className={`gallery-item gallery-item--${index % 3}`}
              key={item.src}
              onClick={() => setActiveImage(gallery.indexOf(item))}
            >
              <img
                src={item.src}
                alt={item.label}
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
      </section>

      {activeImage !== null && (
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
          <img
            src={gallery[activeImage].src}
            alt={gallery[activeImage].label}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </RouteLayout>
  )
}
