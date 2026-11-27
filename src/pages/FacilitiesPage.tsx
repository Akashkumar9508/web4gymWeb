import { Link } from 'react-router-dom'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { siteConfig } from '@/config/site-config'
import { usePageMeta } from '@/lib/use-page-meta'

export default function FacilitiesPage() {
  usePageMeta(siteConfig.pageMeta.facilities.title, siteConfig.pageMeta.facilities.description)

  const { facilities, images } = siteConfig

  return (
    <RouteLayout>
      <RouteHero
        eyebrow="Facility tour"
        title="Everything you need."
        emphasis="Nothing in your way."
        copy="Commercial equipment, structured training zones, and a spacious layout designed for focused sessions."
        image={images.facilitiesHero}
      />

      <section className="experience section-dark">
        <div className="section-heading">
          <div>
            <div className="section-tag">01 / The facilities</div>
            <h2>
              Train without <em>limits.</em>
            </h2>
          </div>
          <p>Every zone is designed around real strength, conditioning, and recovery workflows.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card feature-card--large">
            <img
              src={images.facilitiesStrength}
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
              src={images.facilitiesCardio}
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
              <div className="accent-number">3</div>
              <h3>Dedicated zones</h3>
              <p>Sample layout highlighting strength, cardio, and mobility areas.</p>
            </div>
            <Link className="text-link" to="/contact">
              Book a tour <span>↗</span>
            </Link>
          </article>
        </div>
      </section>

      <section className="programs section-brand">
        <div className="section-heading">
          <div>
            <div className="section-tag">02 / Zone overview</div>
            <h2>
              Space built for <em>consistency.</em>
            </h2>
          </div>
          <div>
            <p>Customize these facility highlights to showcase your client’s floor plan and amenities.</p>
            <div className="contact-actions">
              <Link className="button button-dark" to="/equipment">
                View full equipment list <span>↗</span>
              </Link>
            </div>
          </div>
        </div>
        <div className="program-list">
          {facilities.map((facility, index) => (
            <Link key={facility.title} to="/contact">
              <article>
                <span>0{index + 1}</span>
                <div>
                  <h3>{facility.title}</h3>
                  <p>{facility.text}</p>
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
