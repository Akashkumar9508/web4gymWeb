import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { siteConfig } from '@/config/site-config'
import { animateFilteredItems } from '@/lib/animations'
import { useGSAP } from '@/lib/gsap'
import { useSmoothScroll } from '@/lib/smooth-scroll'
import { usePageMeta } from '@/lib/use-page-meta'

const EQUIPMENT_CATEGORIES = [
  { id: 'all', label: 'All Equipment' },
  { id: 'strength', label: 'Strength Machines' },
  { id: 'free-weights', label: 'Free Weights' },
  { id: 'cardio', label: 'Cardio' },
  { id: 'functional', label: 'Functional' },
] as const

export default function EquipmentPage() {
  usePageMeta(siteConfig.pageMeta.equipment.title, siteConfig.pageMeta.equipment.description)

  const [category, setCategory] = useState<string>('all')
  const [hasFiltered, setHasFiltered] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const { scrollTo, refreshScroll } = useSmoothScroll()

  const { equipmentCatalog, equipmentStandards, home, images } = siteConfig

  const visibleEquipment = useMemo(
    () =>
      category === 'all'
        ? equipmentCatalog
        : equipmentCatalog.filter((item) => item.category === category),
    [category, equipmentCatalog],
  )

  useGSAP(
    () => {
      if (!hasFiltered) return
      const mmFilter = animateFilteredItems(gridRef.current, '.equipment-card')
      refreshScroll()
      return () => {
        mmFilter?.revert()
      }
    },
    { scope: gridRef, dependencies: [category, hasFiltered], revertOnUpdate: true },
  )

  function handleCategorySelect(nextCategory: string) {
    setHasFiltered(true)
    setCategory(nextCategory)
  }

  return (
    <RouteLayout>
      <RouteHero
        eyebrow="Commercial Floor Inventory"
        title="Precision tools for"
        emphasis="real progress."
        copy="Explore every rack, plate, dumbbell run, cardio console, and functional conditioning tool across our gym floor."
        image={images.equipmentHero}
      />

      <section className="equipment section-light">
        <div className="equipment-copy">
          <div className="section-tag">01 / Equipment spotlight</div>
          <h2>
            Built for
            <br />
            <span>every lift.</span>
          </h2>
          <p>
            Our training floor pairs calibrated Olympic free weights with smooth plate-loaded and cable machines so
            members never compromise on movement quality.
          </p>
          <div className="contact-actions">
            <a
              className="button button-dark"
              href="#inventory"
              onClick={(event) => {
                event.preventDefault()
                scrollTo('#inventory')
              }}
            >
              Browse full list <span>↓</span>
            </a>
            <Link className="button button-primary" to="/contact">
              Book a floor tour <span>↗</span>
            </Link>
          </div>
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

      <section id="inventory" className="equipment-catalog section-dark">
        <div className="section-heading">
          <div>
            <div className="section-tag">02 / Equipment directory</div>
            <h2>
              Complete <em>inventory.</em>
            </h2>
          </div>
          <p>
            Filter by training category to review sample equipment stations, weight ranges, and dedicated floor zones.
          </p>
        </div>

        <div className="equipment-toolbar">
          <div className="filters" role="group" aria-label="Filter equipment by category">
            {EQUIPMENT_CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={category === item.id}
                className={category === item.id ? 'filter-active' : ''}
                onClick={() => handleCategorySelect(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="equipment-count">
            Showing {visibleEquipment.length} of {equipmentCatalog.length} stations (Sample)
          </p>
        </div>

        <div className="equipment-grid" ref={gridRef}>
          {visibleEquipment.map((item) => (
            <article className="equipment-card" key={item.name}>
              <div>
                <div className="equipment-card-head">
                  <span className="equipment-zone">{item.zone}</span>
                  <span className="equipment-qty">{item.count}</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.specs}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="programs section-brand">
        <div className="section-heading">
          <div>
            <div className="section-tag">03 / Care & safety</div>
            <h2>
              Maintained to <em>perform.</em>
            </h2>
          </div>
          <p>Every machine, cable, and lifting platform follows regular safety and hygiene routines.</p>
        </div>
        <div className="program-list">
          {equipmentStandards.map((standard, index) => (
            <Link key={standard.title} to="/contact">
              <article>
                <span>0{index + 1}</span>
                <div>
                  <h3>{standard.title}</h3>
                  <p>{standard.text}</p>
                </div>
                <b>↗</b>
              </article>
            </Link>
          ))}
        </div>
      </section>
    </RouteLayout>
  )
}
