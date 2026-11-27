import { Link } from 'react-router-dom'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { siteConfig } from '@/config/site-config'
import { usePageMeta } from '@/lib/use-page-meta'

export default function TermsPage() {
  usePageMeta(siteConfig.pageMeta.terms.title, siteConfig.pageMeta.terms.description)

  const { brand, images, legal } = siteConfig

  return (
    <RouteLayout>
      <RouteHero
        eyebrow={`Legal — ${brand.name}`}
        title="Terms &"
        emphasis="conditions."
        copy="Sample trial pass guidelines, membership policies, and facility safety disclosures."
        image={images.facilitiesHero}
      />

      <section className="legal-section section-light">
        <div className="section-tag">01 / Studio terms</div>
        <h2>
          Clear rules. <span>Fair expectations.</span>
        </h2>
        <div className="legal-notice">{legal.notice}</div>

        <div className="legal-blocks">
          {legal.termsSections.map((section) => (
            <article className="legal-block" key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.body}</p>
            </article>
          ))}
        </div>

        <div className="contact-actions">
          <Link className="button button-dark" to="/programs">
            View membership plans <span>↗</span>
          </Link>
        </div>
      </section>
    </RouteLayout>
  )
}
