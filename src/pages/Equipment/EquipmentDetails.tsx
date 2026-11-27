import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ErrorState, LoadingState, NotFoundState } from '@/components/data-state'
import { RouteLayout } from '@/components/gym-route'
import { useSiteConfig } from '@/lib/site-config-context'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { equipmentService } from '@/services/equipmentService'

export default function EquipmentDetails() {
  const { config } = useSiteConfig()
  const { slug = '' } = useParams()
  const [selectedImage, setSelectedImage] = useState<string>('')

  const { data, loading, error, reload } = useAsyncData(
    async () => {
      const [item, related] = await Promise.all([
        equipmentService.getBySlug(slug),
        equipmentService.getRelated(slug, 3),
      ])
      return { item: item ?? null, related }
    },
    [slug],
  )

  const item = data?.item ?? null
  const related = data?.related ?? []

  useEffect(() => {
    if (item) {
      setSelectedImage(item.image)
    }
  }, [item])

  usePageMeta(
    item
      ? `${item.name} | Equipment | ${config.brand.name}`
      : `Equipment Details | ${config.brand.name}`,
    item ? item.shortDescription : config.pageMeta.equipment.description,
    config.seo.keywords,
  )

  const activePhoto = selectedImage || item?.image || ''

  return (
    <RouteLayout ready={!loading} animationKey={`${slug}-${loading ? 'loading' : 'ready'}`}>
      {loading && <LoadingState label="Loading equipment details..." />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && !item && (
        <NotFoundState
          resourceName="Equipment"
          backTo="/equipment"
          backLabel="Back to Equipment"
        />
      )}

      {!loading && !error && item && (
        <>
          <section className="detail-hero section-dark">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Equipment', to: '/equipment' },
                { label: item.name },
              ]}
            />
            <div className="detail-hero-grid">
              <div className="detail-gallery">
                <div className="detail-main-image">
                  <img src={activePhoto} alt={item.imageAlt} />
                </div>
                {item.images.length > 1 && (
                  <div className="detail-thumbs" role="group" aria-label="Additional equipment views">
                    {item.images.map((imgUrl, idx) => (
                      <button
                        key={`${imgUrl}-${idx}`}
                        type="button"
                        className={`detail-thumb ${activePhoto === imgUrl ? 'detail-thumb--active' : ''}`}
                        onClick={() => setSelectedImage(imgUrl)}
                        aria-label={`View image ${idx + 1} of ${item.name}`}
                      >
                        <img src={imgUrl} alt={`${item.name} view ${idx + 1}`} loading="lazy" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="detail-summary">
                <div className="detail-meta-tags">
                  <span className="detail-badge">{item.category}</span>
                  <span className="detail-badge detail-badge--outline">{item.zone}</span>
                  <span className="detail-badge detail-badge--outline">{item.count}</span>
                </div>
                <h1>{item.name}</h1>
                <p className="detail-lead">{item.description}</p>

                <div className="detail-muscle-groups">
                  <div>
                    <small>Primary Muscle Groups</small>
                    <div className="tag-list">
                      {item.primaryMuscleGroups.map((muscle) => (
                        <span className="tag-chip tag-chip--primary" key={muscle}>
                          {muscle}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <small>Secondary Muscle Groups</small>
                    <div className="tag-list">
                      {item.secondaryMuscleGroups.map((muscle) => (
                        <span className="tag-chip" key={muscle}>
                          {muscle}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="contact-actions">
                  <Link className="button button-primary" to="/contact">
                    Book a trial on this gear <span>↗</span>
                  </Link>
                  <Link className="button button-outline" to="/equipment">
                    ← Back to Equipment
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="detail-body section-light">
            <div className="detail-specs-grid">
              <article className="detail-panel">
                <div className="section-tag">01 / Key benefits</div>
                <h2>Why train on it</h2>
                <ul className="detail-list">
                  {item.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </article>

              <article className="detail-panel">
                <div className="section-tag">02 / How to use</div>
                <h2>Setup & execution</h2>
                <ol className="detail-list detail-list--ordered">
                  {item.howToUse.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </article>

              <article className="detail-panel">
                <div className="section-tag">03 / Safety instructions</div>
                <h2>Train safely</h2>
                <ul className="detail-list">
                  {item.safetyInstructions.map((rule) => (
                    <li key={rule}>{rule}</li>
                  ))}
                </ul>
              </article>

              <article className="detail-panel">
                <div className="section-tag">04 / Programming & models</div>
                <h2>Recommended usage</h2>
                <p className="detail-copy">{item.recommendedUsage}</p>
                {item.variations && item.variations.length > 0 && (
                  <div className="detail-variations">
                    <small>Available Models / Variations</small>
                    <div className="tag-list tag-list--light">
                      {item.variations.map((variant) => (
                        <span className="tag-chip tag-chip--light" key={variant}>
                          {variant}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            </div>
          </section>

          {related.length > 0 && (
            <section className="equipment-catalog section-dark">
              <div className="section-heading">
                <div>
                  <div className="section-tag">05 / Keep exploring</div>
                  <h2>
                    Related <em>equipment.</em>
                  </h2>
                </div>
                <p>Explore complementary machines and free-weight stations on the floor.</p>
              </div>
              <div className="equipment-grid">
                {related.map((rel) => (
                  <article className="equipment-card" key={rel.id}>
                    <Link to={`/equipment/${rel.slug}`} className="equipment-card-media">
                      <img src={rel.image} alt={rel.imageAlt} loading="lazy" decoding="async" />
                    </Link>
                    <div className="equipment-card-body">
                      <div className="equipment-card-head">
                        <span className="equipment-zone">{rel.category}</span>
                        <span className="equipment-qty">{rel.count}</span>
                      </div>
                      <h3>{rel.name}</h3>
                      <p>{rel.shortDescription}</p>
                    </div>
                    <div className="equipment-card-footer">
                      <Link className="button button-primary button-sm" to={`/equipment/${rel.slug}`}>
                        View Details <span>↗</span>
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
