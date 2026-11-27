import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ErrorState, LoadingState, NotFoundState } from '@/components/data-state'
import { RouteLayout } from '@/components/gym-route'
import { useSiteConfig } from '@/lib/site-config-context'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { facilitiesService } from '@/services/facilitiesService'

export default function FacilityDetails() {
  const { config } = useSiteConfig()
  const { slug = '' } = useParams()
  const [selectedImage, setSelectedImage] = useState<string>('')

  const { data, loading, error, reload } = useAsyncData(async () => {
    const [facility, related] = await Promise.all([
      facilitiesService.getBySlug(slug),
      facilitiesService.getRelated(slug, 3),
    ])
    return { facility: facility ?? null, related }
  }, [slug])

  const facility = data?.facility ?? null
  const related = data?.related ?? []

  useEffect(() => {
    if (facility) {
      setSelectedImage(facility.mainImage)
    }
  }, [facility])

  usePageMeta(
    facility
      ? `${facility.name} | Facilities | ${config.brand.name}`
      : `Facility Details | ${config.brand.name}`,
    facility ? facility.shortDescription : config.pageMeta.facilities.description,
    config.seo.keywords,
  )

  const allPhotos = facility
    ? [facility.mainImage, ...facility.additionalImages.filter((u) => u !== facility.mainImage)]
    : []
  const activePhoto = selectedImage || facility?.mainImage || ''

  return (
    <RouteLayout ready={!loading} animationKey={`${slug}-${loading ? 'loading' : 'ready'}`}>
      {loading && <LoadingState label="Loading facility details..." />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && !facility && (
        <NotFoundState resourceName="Facility" backTo="/facilities" backLabel="Back to Facilities" />
      )}

      {!loading && !error && facility && (
        <>
          <section className="detail-hero section-dark">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Facilities', to: '/facilities' },
                { label: facility.name },
              ]}
            />
            <div className="detail-hero-grid">
              <div className="detail-gallery">
                <div className="detail-main-image">
                  <img src={activePhoto} alt={facility.mainImageAlt} />
                </div>
                {allPhotos.length > 1 && (
                  <div className="detail-thumbs" role="group" aria-label="Additional facility photos">
                    {allPhotos.map((imgUrl, idx) => (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        className={`detail-thumb ${activePhoto === imgUrl ? 'detail-thumb--active' : ''}`}
                        onClick={() => setSelectedImage(imgUrl)}
                        aria-label={`View photo ${idx + 1} of ${facility.name}`}
                      >
                        <img src={imgUrl} alt={`${facility.name} photo ${idx + 1}`} loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="detail-summary">
                <div className="detail-meta-tags">
                  <span className="detail-badge">Facility Zone</span>
                  <span className="detail-badge detail-badge--outline">{facility.timings}</span>
                </div>
                <h1>{facility.name}</h1>
                <p className="detail-lead">{facility.description}</p>

                <div className="contact-actions">
                  <Link className="button button-primary" to="/contact">
                    Book a facility tour <span>↗</span>
                  </Link>
                  <Link className="button button-outline" to="/facilities">
                    ← Back to Facilities
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="detail-body section-light">
            <div className="detail-specs-grid">
              <article className="detail-panel">
                <div className="section-tag">01 / Key features</div>
                <h2>Inside this space</h2>
                <ul className="detail-list">
                  {facility.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>

              <article className="detail-panel">
                <div className="section-tag">02 / Member benefits</div>
                <h2>Built for your routine</h2>
                <ul className="detail-list">
                  {facility.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          {related.length > 0 && (
            <section className="equipment-catalog section-dark">
              <div className="section-heading">
                <div>
                  <div className="section-tag">03 / More spaces</div>
                  <h2>
                    Other <em>facilities.</em>
                  </h2>
                </div>
                <p>Explore more training zones and member amenities across the gym.</p>
              </div>
              <div className="equipment-grid">
                {related.map((rel) => (
                  <article className="equipment-card" key={rel.id}>
                    <Link to={`/facilities/${rel.slug}`} className="equipment-card-media">
                      <img src={rel.mainImage} alt={rel.mainImageAlt} loading="lazy" decoding="async" />
                    </Link>
                    <div className="equipment-card-body">
                      <div className="equipment-card-head">
                        <span className="equipment-zone">{rel.timings}</span>
                      </div>
                      <h3>{rel.name}</h3>
                      <p>{rel.shortDescription}</p>
                    </div>
                    <div className="equipment-card-footer">
                      <Link className="button button-primary button-sm" to={`/facilities/${rel.slug}`}>
                        View Facility <span>↗</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </RouteLayout>
  )
}
