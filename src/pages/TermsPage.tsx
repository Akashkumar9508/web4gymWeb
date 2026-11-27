import { Link } from 'react-router-dom'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { useSiteConfig } from '@/lib/site-config-context'
import { usePageMeta } from '@/lib/use-page-meta'

export default function TermsPage() {
  const { config } = useSiteConfig()
  const { brand, images, legal, pageMeta, seo } = config
  usePageMeta(pageMeta.terms.title, pageMeta.terms.description, seo.keywords)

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
