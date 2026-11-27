import { Link } from 'react-router-dom'
import { FaqAccordion } from '@/components/faq-accordion'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { siteConfig } from '@/config/site-config'
import { usePageMeta } from '@/lib/use-page-meta'

export default function ProgramsPage() {
  usePageMeta(siteConfig.pageMeta.programs.title, siteConfig.pageMeta.programs.description)

  const { images, memberships, programs } = siteConfig

  return (
    <RouteLayout>
      <RouteHero
        eyebrow="Choose your path"
        title="Train with"
        emphasis="purpose."
        copy="Whether building foundational fitness or chasing new strength milestones, every program adapts to your pace."
        image={images.programsHero}
      />

      <section className="programs section-brand">
        <div className="section-heading">
          <div>
            <div className="section-tag">01 / Programs</div>
            <h2>
              Your work.
              <br />
              <em>Your pace.</em>
            </h2>
          </div>
          <p>Structured training tracks you can tailor to any client’s coaching offerings.</p>
        </div>
        <div className="program-list">
          {programs.map((program, index) => (
            <Link key={program.title} to="/contact">
              <article>
                <span>0{index + 1}</span>
                <div>
                  <h3>{program.title}</h3>
                  <p>{program.text}</p>
                </div>
                <b>↗</b>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <section id="memberships" className="memberships section-dark">
        <div className="section-heading">
          <div>
            <div className="section-tag">02 / Sample memberships</div>
            <h2>
              Simple <em>plans.</em>
            </h2>
          </div>
          <p>Demo membership tiers (Basic, Standard, Premium). Update pricing and inclusions per gym client.</p>
        </div>
        <div className="membership-grid">
          {memberships.map((plan) => (
            <article
              key={plan.tier}
              className={`membership-card ${'highlighted' in plan && plan.highlighted ? 'membership-card--featured' : ''}`}
            >
              <div>
                <span className="membership-badge">{plan.badge}</span>
                <h3>{plan.tier}</h3>
                <p className="membership-price">{plan.price}</p>
                <p className="membership-desc">{plan.description}</p>
                <ul className="membership-features">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
              <Link className="button button-primary" to={`/contact?plan=${encodeURIComponent(plan.tier)}`}>
                Choose {plan.tier} <span>↗</span>
              </Link>
            </article>
          ))}
        </div>
        <div className="memberships-footer">
          <p className="memberships-note">
            Want to compare quarterly/annual options and a full benefit breakdown?
          </p>
          <Link className="text-link" to="/plans">
            View full plans comparison <span>↗</span>
          </Link>
        </div>
      </section>

      <FaqAccordion
        sectionClassName="faq-section section-light"
        tag="03 / Membership FAQ"
        heading="Clear answers"
        emphasis="before you join."
        copy="Sample trial, beginner onboarding, and membership flexibility questions."
      />

      <section className="intro section-light section-light--alt">
        <div className="section-tag">04 / Start here</div>
        <div className="intro-grid">
          <h2>
            Consistency is
            <br />
            <span>the program.</span>
          </h2>
          <div>
            <p className="lead">
              The best plan is one you can sustain. Reach out to our coaching desk to pick the membership tier and
              schedule that aligns with your goals.
            </p>
            <Link className="button button-dark" to="/contact">
              Find your fit <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
    </RouteLayout>
  )
}
