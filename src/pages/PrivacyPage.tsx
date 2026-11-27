import { Link } from 'react-router-dom'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { useSiteConfig } from '@/lib/site-config-context'
import { usePageMeta } from '@/lib/use-page-meta'

export default function PrivacyPage() {
  const { config } = useSiteConfig()
  const { brand, images, legal, pageMeta, seo } = config
  usePageMeta(pageMeta.privacy.title, pageMeta.privacy.description, seo.keywords)

  return (
    <RouteLayout>
      <RouteHero
        eyebrow={`Legal — ${brand.name}`}
        title="Privacy"
        emphasis="policy."
        copy="How inquiry contact details submitted through our forms are collected and handled."
        image={images.galleryHero}
      />

      <section className="legal-section section-light">
        <div className="section-tag">01 / Privacy notice</div>
        <h2>
          Your data. <span>Our responsibility.</span>
        </h2>
        <div className="legal-notice">{legal.notice}</div>

        <div className="legal-blocks">
          {legal.privacySections.map((section) => (
            <article className="legal-block" key={section.heading}>
              <h3>{section.heading}</h3>
              <p>{section.body}</p>
            </article>
          ))}
        </div>

        <div className="contact-actions">
          <Link className="button button-dark" to="/contact">
            Return to contact <span>↗</span>
          </Link>
        </div>
      </section>
    </RouteLayout>
  )
}
