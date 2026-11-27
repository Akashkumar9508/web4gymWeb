import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '@/components/breadcrumbs'
import { ErrorState, LoadingState, NotFoundState } from '@/components/data-state'
import { RouteLayout } from '@/components/gym-route'
import { getWhatsAppHref } from '@/data/gymConfig'
import { useSiteConfig } from '@/lib/site-config-context'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { facilitiesService } from '@/services/facilitiesService'
import { plansService } from '@/services/plansService'

export default function PlanDetails() {
  const { config } = useSiteConfig()
  const { slug = '' } = useParams()

  const { data, loading, error, reload } = useAsyncData(async () => {
    const [plan, allPlans, allFacilities] = await Promise.all([
      plansService.getBySlug(slug),
      plansService.getAll(),
      facilitiesService.getAll(),
    ])
    return {
      plan: plan ?? null,
      otherPlans: allPlans.filter((p) => p.slug !== slug),
      facilities: allFacilities,
    }
  }, [slug])

  const plan = data?.plan ?? null

  usePageMeta(
    plan ? `${plan.name} | Plans | ${config.brand.name}` : `Plan Details | ${config.brand.name}`,
    plan ? plan.shortDescription : config.pageMeta.plans.description,
    config.seo.keywords,
  )

  return (
    <RouteLayout ready={!loading} animationKey={`${slug}-${loading ? 'loading' : 'ready'}`}>
      {loading && <LoadingState label="Loading membership plan..." />}
      {error && <ErrorState message={error} onRetry={reload} />}
      {!loading && !error && !plan && (
        <NotFoundState resourceName="Membership Plan" backTo="/plans" backLabel="Back to Plans" />
      )}

      {!loading && !error && plan && (
        <>
          <section className="detail-hero section-dark">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Plans', to: '/plans' },
                { label: plan.name },
              ]}
            />
            <div className="detail-summary detail-summary--wide">
              <div className="detail-meta-tags">
                <span className="detail-badge">{plan.badge}</span>
                <span className="detail-badge detail-badge--outline">{plan.duration}</span>
              </div>
              <h1>{plan.name}</h1>
              <p className="detail-price-hero">
                {plan.price} <span>· {plan.quarterlyPrice} · {plan.annualPrice}</span>
              </p>
              <p className="detail-lead">{plan.description}</p>
              <p className="membership-ideal">Ideal for: {plan.idealFor}</p>

              <div className="contact-actions">
                <Link
                  className="button button-primary"
                  to={`/contact?plan=${encodeURIComponent(plan.tier)}`}
                >
                  {plan.ctaText} <span>↗</span>
                </Link>
                <a
                  className="button button-outline"
                  href={getWhatsAppHref(plan.name, config)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ask on WhatsApp <span>↗</span>
                </a>
                <Link className="button button-outline" to="/plans">
                  ← Back to Plans
                </Link>
              </div>
            </div>
          </section>

          <section className="detail-body section-light">
            <div className="detail-specs-grid">
              <article className="detail-panel">
                <div className="section-tag">01 / Plan features</div>
                <h2>What is included</h2>
                <ul className="detail-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </article>

              <article className="detail-panel">
                <div className="section-tag">02 / Member benefits</div>
                <h2>Why choose {plan.tier}</h2>
                <ul className="detail-list">
                  {plan.benefits.map((benefit) => (
                    <li key={benefit}>{benefit}</li>
                  ))}
                </ul>
              </article>

              <article className="detail-panel">
                <div className="section-tag">03 / Facilities included</div>
                <h2>Studio access</h2>
                <div className="tag-list tag-list--light">
                  {plan.facilitiesIncluded.map((facName) => {
                    const matched = data?.facilities.find(
                      (f) => f.name.toLowerCase() === facName.toLowerCase(),
                    )
                    return matched ? (
                      <Link
                        className="tag-chip tag-chip--light tag-chip--link"
                        key={facName}
                        to={`/facilities/${matched.slug}`}
                      >
                        {facName} ↗
                      </Link>
                    ) : (
                      <span className="tag-chip tag-chip--light" key={facName}>
                        {facName}
                      </span>
                    )
                  })}
                </div>
              </article>

              <article className="detail-panel">
                <div className="section-tag">04 / Terms & conditions</div>
                <h2>Plan policy notes</h2>
                <ul className="detail-list">
                  {plan.termsAndConditions.map((term) => (
                    <li key={term}>{term}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>

          {data && data.otherPlans.length > 0 && (
            <section className="memberships section-dark">
              <div className="section-heading">
                <div>
                  <div className="section-tag">05 / Other tiers</div>
                  <h2>
                    Compare <em>alternatives.</em>
                  </h2>
                </div>
                <p>Explore other sample membership options to match your schedule and coaching needs.</p>
              </div>
              <div className="membership-grid">
                {data.otherPlans.map((other) => (
                  <article
                    key={other.id}
                    className={`membership-card ${other.highlighted ? 'membership-card--featured' : ''}`}
                  >
                    <div>
                      <span className="membership-badge">{other.badge}</span>
                      <h3>{other.name}</h3>
                      <p className="membership-price">{other.price}</p>
                      <p className="membership-desc">{other.shortDescription}</p>
                    </div>
                    <Link className="button button-primary" to={`/plans/${other.slug}`}>
                      View {other.tier} Details <span>↗</span>
                    </Link>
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
