import { useRef, useState } from 'react'
import { Check, Minus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ErrorState, LoadingState } from '@/components/data-state'
import { FaqAccordion } from '@/components/faq-accordion'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { gsap, MOTION_QUERIES, useGSAP } from '@/lib/gsap'
import { useSiteConfig } from '@/lib/site-config-context'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { plansService } from '@/services/plansService'

type BillingCycle = 'monthly' | 'quarterly' | 'annual'

const BILLING_LABELS: Array<{ id: BillingCycle; label: string }> = [
  { id: 'monthly', label: 'Monthly (Sample)' },
  { id: 'quarterly', label: 'Quarterly (Sample)' },
  { id: 'annual', label: 'Annual (Sample)' },
]

export default function Plans() {
  const { config } = useSiteConfig()
  usePageMeta(config.pageMeta.plans.title, config.pageMeta.plans.description, config.seo.keywords)

  const [billing, setBilling] = useState<BillingCycle>('monthly')
  const [hasSwitchedBilling, setHasSwitchedBilling] = useState(false)
  const plansGridRef = useRef<HTMLDivElement>(null)

  const { data, loading, error, reload } = useAsyncData(async () => {
    const [memberships, planComparison, planAddons] = await Promise.all([
      plansService.getAll(),
      plansService.getComparison(),
      plansService.getAddons(),
    ])
    return { memberships, planComparison, planAddons }
  }, [])

  useGSAP(
    () => {
      if (!hasSwitchedBilling || !plansGridRef.current || loading) return
      const reduceMotion = window.matchMedia(MOTION_QUERIES.reduceMotion).matches
      if (reduceMotion) return

      const prices = plansGridRef.current.querySelectorAll<HTMLElement>('.membership-price')
      gsap.fromTo(
        prices,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.05, ease: 'power2.out', clearProps: 'transform' },
      )
    },
    { scope: plansGridRef, dependencies: [billing, hasSwitchedBilling, loading], revertOnUpdate: true },
  )

  function handleBillingSelect(cycle: BillingCycle) {
    setHasSwitchedBilling(true)
    setBilling(cycle)
  }

  return (
    <RouteLayout ready={!loading} animationKey={loading ? 'loading' : 'loaded'}>
      <RouteHero
        eyebrow="Memberships & Pricing"
        title="Plans built for"
        emphasis="real consistency."
        copy="Compare Basic, Standard, and Premium membership tiers, included facilities, and trial options."
        image={config.images.plansHero}
      />

      {loading && <LoadingState label="Loading membership plans..." />}
      {error && <ErrorState message={error} onRetry={reload} />}

      {!loading && !error && data && (
        <>
          <section className="memberships section-dark">
            <div className="section-heading">
              <div>
                <div className="section-tag">01 / All membership plans</div>
                <h2>
                  Choose your <em>plan.</em>
                </h2>
              </div>
              <p>
                Every tier is powered by our centralized plans data module—update pricing, inclusions, or add plans in
                seconds.
              </p>
            </div>

            <div className="billing-toggle" role="group" aria-label="Select billing cycle preview">
              {BILLING_LABELS.map((item) => {
                const active = billing === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`billing-chip ${active ? 'billing-chip--active' : ''}`}
                    aria-pressed={active}
                    onClick={() => handleBillingSelect(item.id)}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>

            <div className="membership-grid" ref={plansGridRef}>
              {data.memberships.map((plan) => {
                const displayedPrice =
                  billing === 'monthly'
                    ? plan.price
                    : billing === 'quarterly'
                      ? plan.quarterlyPrice
                      : plan.annualPrice

                return (
                  <article
                    key={plan.id}
                    className={`membership-card ${plan.highlighted ? 'membership-card--featured' : ''}`}
                  >
                    <div>
                      <span className="membership-badge">{plan.badge}</span>
                      <h3>{plan.name}</h3>
                      <p className="membership-price">{displayedPrice}</p>
                      <p className="membership-ideal">Ideal for: {plan.idealFor}</p>
                      <p className="membership-desc">{plan.shortDescription}</p>
                      <ul className="membership-features">
                        {plan.features.map((feature) => (
                          <li key={feature}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="plan-card-actions">
                      <Link className="button button-primary" to={`/plans/${plan.slug}`}>
                        View Plan Details <span>↗</span>
                      </Link>
                      <Link
                        className="button button-outline"
                        to={`/contact?plan=${encodeURIComponent(plan.tier)}`}
                      >
                        {plan.ctaText} <span>↗</span>
                      </Link>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <section className="comparison-section section-light">
            <div className="section-heading">
              <div>
                <div className="section-tag">02 / Feature comparison</div>
                <h2>
                  Compare every <span>tier.</span>
                </h2>
              </div>
              <p>Side-by-side breakdown across Basic, Standard, and Premium sample memberships.</p>
            </div>

            <div className="comparison-wrap">
              <table className="comparison-table">
                <thead>
                  <tr>
                    <th scope="col">Included Benefit</th>
                    <th scope="col">Basic</th>
                    <th scope="col">Standard</th>
                    <th scope="col">Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {data.planComparison.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <td>
                        {row.basic ? (
                          <span className="comparison-yes" aria-label="Included">
                            <Check size={16} aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="comparison-no" aria-label="Not included">
                            <Minus size={16} aria-hidden="true" />
                          </span>
                        )}
                      </td>
                      <td>
                        {row.standard ? (
                          <span className="comparison-yes" aria-label="Included">
                            <Check size={16} aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="comparison-no" aria-label="Not included">
                            <Minus size={16} aria-hidden="true" />
                          </span>
                        )}
                      </td>
                      <td>
                        {row.premium ? (
                          <span className="comparison-yes" aria-label="Included">
                            <Check size={16} aria-hidden="true" />
                          </span>
                        ) : (
                          <span className="comparison-no" aria-label="Not included">
                            <Minus size={16} aria-hidden="true" />
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="programs section-brand">
            <div className="section-heading">
              <div>
                <div className="section-tag">03 / Passes & add-ons</div>
                <h2>
                  Flexible <em>extras.</em>
                </h2>
              </div>
              <p>Optional trial passes and coaching packs available alongside monthly memberships.</p>
            </div>
            <div className="program-list">
              {data.planAddons.map((addon, index) => (
                <Link key={addon.id} to="/contact">
                  <article>
                    <span>0{index + 1}</span>
                    <div>
                      <h3>{addon.title}</h3>
                      <p>{addon.text}</p>
                    </div>
                    <b>↗</b>
                  </article>
                </Link>
              ))}
            </div>
          </section>

          <FaqAccordion
            sectionClassName="faq-section section-light section-light--alt"
            tag="04 / Membership FAQ"
            heading="Plan"
            emphasis="questions."
            copy="Sample trial pass, pause/freeze, and onboarding answers."
          />
        </>
      )}
    </RouteLayout>
  )
}
