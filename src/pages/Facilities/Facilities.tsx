import { Link } from 'react-router-dom'
import { ErrorState, LoadingState } from '@/components/data-state'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { useSiteConfig } from '@/lib/site-config-context'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { facilitiesService } from '@/services/facilitiesService'

export default function Facilities() {
  const { config } = useSiteConfig()
  usePageMeta(
    config.pageMeta.facilities.title,
    config.pageMeta.facilities.description,
    config.seo.keywords,
  )

  const { data: facilities, loading, error, reload } = useAsyncData(
    () => facilitiesService.getAll(),
    [],
  )

  return (
    <RouteLayout ready={!loading} animationKey={loading ? 'loading' : 'loaded'}>
      <RouteHero
        eyebrow="Facility tour"
        title="Everything you need."
        emphasis="Nothing in your way."
        copy="Commercial strength floors, daylight cardio studios, personal training zones, locker rooms, showers, and parking."
        image={config.images.facilitiesHero}
      />

      {loading && <LoadingState label="Loading gym facilities..." />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && facilities && (
        <>
          <section className="experience section-dark">
            <div className="section-heading">
              <div>
                <div className="section-tag">01 / Featured zones</div>
                <h2>
                  Train without <em>limits.</em>
                </h2>
              </div>
              <p>Every zone is designed around real strength, conditioning, and recovery workflows.</p>
            </div>
            <div className="feature-grid">
              <article className="feature-card feature-card--large">
                <img
                  src={config.images.facilitiesStrength}
                  alt="Strength training zone with Olympic barbells and racks"
                  width={1000}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <span>01</span>
                  <h3>Strength floor</h3>
                  <p>Calibrated plates, power racks, and heavy dumbbells for steady progression.</p>
                </div>
              </article>
              <article className="feature-card">
                <img
                  src={config.images.facilitiesCardio}
                  alt="Treadmills and conditioning machines in the cardio studio"
                  width={700}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
                <div>
                  <span>02</span>
                  <h3>Cardio studio</h3>
                  <p>Treadmills, bikes, and ergs arranged for focused endurance work.</p>
                </div>
              </article>
              <article className="feature-card feature-card--accent">
                <div>
                  <div className="accent-number">{facilities.length}</div>
                  <h3>Club spaces</h3>
                  <p>Training zones and daily amenities built to support every workout.</p>
                </div>
                <Link className="text-link" to="/equipment">
                  View equipment <span>↗</span>
                </Link>
              </article>
            </div>
          </section>

          <section className="equipment-catalog section-light">
            <div className="section-heading">
              <div>
                <div className="section-tag">02 / All facilities</div>
                <h2>
                  Explore every <span>space.</span>
                </h2>
              </div>
              <p>Click any facility or amenity card to see timings, features, and member benefits.</p>
            </div>

            <div className="equipment-grid">
              {facilities.map((facility) => (
                <article className="equipment-card equipment-card--light" key={facility.id}>
                  <Link to={`/facilities/${facility.slug}`} className="equipment-card-media">
                    <img
                      src={facility.mainImage}
                      alt={facility.mainImageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </Link>
                  <div className="equipment-card-body">
                    <div className="equipment-card-head">
                      <span className="equipment-zone equipment-zone--light">{facility.timings}</span>
                    </div>
                    <h3>{facility.name}</h3>
                    <p>{facility.shortDescription}</p>
                  </div>
                  <div className="equipment-card-footer">
                    <Link
                      className="button button-dark button-sm"
                      to={`/facilities/${facility.slug}`}
                    >
                      View Facility <span>↗</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="programs section-brand">
            <div className="section-heading">
              <div>
                <div className="section-tag">03 / Book a visit</div>
                <h2>
                  Experience the <em>floor.</em>
                </h2>
              </div>
              <div>
                <p>Walk through our strength, cardio, functional, and locker areas in person.</p>
                <div className="contact-actions">
                  <Link className="button button-dark" to="/contact">
                    Schedule a tour <span>↗</span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </RouteLayout>
  )
}
