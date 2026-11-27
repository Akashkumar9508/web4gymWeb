import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { EmptyState, ErrorState, LoadingState } from '@/components/data-state'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { animateFilteredItems } from '@/lib/animations'
import { useGSAP } from '@/lib/gsap'
import { useSiteConfig } from '@/lib/site-config-context'
import { useSmoothScroll } from '@/lib/smooth-scroll'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { EQUIPMENT_CATEGORIES, equipmentService } from '@/services/equipmentService'

export default function Equipment() {
  const { config } = useSiteConfig()
  usePageMeta(
    config.pageMeta.equipment.title,
    config.pageMeta.equipment.description,
    config.seo.keywords,
  )

  const [category, setCategory] = useState<string>('All')
  const [hasFiltered, setHasFiltered] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const { scrollTo, refreshScroll } = useSmoothScroll()

  const { data: equipmentList, loading, error, reload } = useAsyncData(
    () => equipmentService.getAll(),
    [],
  )

  const visibleEquipment = useMemo(() => {
    if (!equipmentList) return []
    return category === 'All'
      ? equipmentList
      : equipmentList.filter((item) => item.category === category)
  }, [category, equipmentList])

  useGSAP(
    () => {
      if (!hasFiltered || loading) return
      const mmFilter = animateFilteredItems(gridRef.current, '.equipment-card')
      refreshScroll()
      return () => {
        mmFilter?.revert()
      }
    },
    { scope: gridRef, dependencies: [category, hasFiltered, loading], revertOnUpdate: true },
  )

  function handleCategorySelect(nextCategory: string) {
    setHasFiltered(true)
    setCategory(nextCategory)
  }

  return (
    <RouteLayout ready={!loading} animationKey={loading ? 'loading' : 'loaded'}>
      <RouteHero
        eyebrow="Commercial Floor Inventory"
        title="Precision tools for"
        emphasis="real progress."
        copy="Explore every chest press, cable tower, Olympic rack, dumbbell run, and cardio console across our gym floor."
        image={config.images.equipmentHero}
      />

      {loading && <LoadingState label="Loading gym equipment catalog..." />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && equipmentList && (
        <>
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
                src={config.images.detail}
                alt={config.home.equipment.imageAlt}
                loading="lazy"
                decoding="async"
              />
              <div className="image-caption">
                {config.home.equipment.captionLine1}
                <br />
                {config.home.equipment.captionLine2}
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
                Filter by muscle group or training style and click any machine to view benefits, instructions, and safety
                guides.
              </p>
            </div>

            <div className="equipment-toolbar">
              <div className="filters" role="group" aria-label="Filter equipment by category">
                {EQUIPMENT_CATEGORIES.map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={category === item}
                    className={category === item ? 'filter-active' : ''}
                    onClick={() => handleCategorySelect(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <p className="equipment-count">
                Showing {visibleEquipment.length} of {equipmentList.length} items (Sample)
              </p>
            </div>

            {visibleEquipment.length === 0 ? (
              <EmptyState
                title="No equipment in this category yet"
                description="Select another muscle group or reset to view the full gym equipment inventory."
                actionLabel="Show all equipment"
                onAction={() => handleCategorySelect('All')}
              />
            ) : (
              <div className="equipment-grid" ref={gridRef}>
                {visibleEquipment.map((item) => (
                  <article className="equipment-card" key={item.id}>
                    <Link to={`/equipment/${item.slug}`} className="equipment-card-media">
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                    </Link>
                    <div className="equipment-card-body">
                      <div className="equipment-card-head">
                        <span className="equipment-zone">{item.category}</span>
                        <span className="equipment-qty">{item.count}</span>
                      </div>
                      <h3>{item.name}</h3>
                      <p>{item.shortDescription}</p>
                      <p className="equipment-muscles">
                        <strong>Primary Muscles:</strong> {item.primaryMuscleGroups.join(', ')}
                      </p>
                    </div>
                    <div className="equipment-card-footer">
                      <Link className="button button-primary button-sm" to={`/equipment/${item.slug}`}>
                        View Details <span>↗</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            )}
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
              {config.equipmentStandards.map((standard, index) => (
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
        </>
      )}
    </RouteLayout>
  )
}
