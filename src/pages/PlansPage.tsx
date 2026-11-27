import { useRef, useState } from 'react'
import { Check, Minus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FaqAccordion } from '@/components/faq-accordion'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { siteConfig } from '@/config/site-config'
import { gsap, MOTION_QUERIES, useGSAP } from '@/lib/gsap'
import { usePageMeta } from '@/lib/use-page-meta'

type BillingCycle = 'monthly' | 'quarterly' | 'annual'

const BILLING_LABELS: Array<{ id: BillingCycle; label: string }> = [
  { id: 'monthly', label: 'Monthly (Sample)' },
  { id: 'quarterly', label: 'Quarterly (Sample)' },
  { id: 'annual', label: 'Annual (Sample)' },
]

export default function PlansPage() {
  usePageMeta(siteConfig.pageMeta.plans.title, siteConfig.pageMeta.plans.description)

  const [billing, setBilling] = useState<BillingCycle>('monthly')
  const [hasSwitchedBilling, setHasSwitchedBilling] = useState(false)
  const plansGridRef = useRef<HTMLDivElement>(null)

  const { images, memberships, planAddons, planComparison } = siteConfig

  useGSAP(
    () => {
      if (!hasSwitchedBilling || !plansGridRef.current) return
      const reduceMotion = window.matchMedia(MOTION_QUERIES.reduceMotion).matches
      if (reduceMotion) return

      const prices = plansGridRef.current.querySelectorAll<HTMLElement>('.membership-price')
      gsap.fromTo(
        prices,
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.32, stagger: 0.05, ease: 'power2.out', clearProps: 'transform' },
      )
    },
    { scope: plansGridRef, dependencies: [billing, hasSwitchedBilling], revertOnUpdate: true },
  )

  function handleBillingSelect(cycle: BillingCycle) {
    setHasSwitchedBilling(true)
    setBilling(cycle)
  }

  return (
    <RouteLayout>
      <RouteHero
        eyebrow="Memberships & Pricing"
        title="Plans built for"
        emphasis="real consistency."
        copy="Compare Basic, Standard, and Premium membership tiers, included training perks, and trial visit options."
        image={images.plansHero}
      />

      <section className="memberships section-dark">
        <div className="section-heading">
          <div>
            <div className="section-tag">01 / All membership plans</div>
            <h2>
              Choose your <em>plan.</em>
            </h2>
          </div>
          <p>Transparent sample tiers ready to customize with your client’s exact pricing and contract rules.</p>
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
          {memberships.map((plan) => {
            const displayedPrice =
              billing === 'monthly'
                ? plan.price
                : billing === 'quarterly'
                  ? plan.quarterlyPrice
                  : plan.annualPrice

            return (
              <article
                key={plan.tier}
                className={`membership-card ${'highlighted' in plan && plan.highlighted ? 'membership-card--featured' : ''}`}
              >
                <div>
                  <span className="membership-badge">{plan.badge}</span>
                  <h3>{plan.tier}</h3>
                  <p className="membership-price">{displayedPrice}</p>
                  <p className="membership-ideal">Ideal for: {plan.idealFor}</p>
                  <p className="membership-desc">{plan.description}</p>
                  <ul className="membership-features">
                    {plan.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
                <Link
                  className="button button-primary"
                  to={`/contact?plan=${encodeURIComponent(plan.tier)}`}
                >
                  Choose {plan.tier} <span>↗</span>
                </Link>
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
              {planComparison.map((row) => (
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
          {planAddons.map((addon, index) => (
            <Link key={addon.title} to="/contact">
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
    </RouteLayout>
  )
}
