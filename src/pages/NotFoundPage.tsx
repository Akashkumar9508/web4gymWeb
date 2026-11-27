import { Link } from 'react-router-dom'
import { RouteLayout } from '@/components/gym-route'
import { useSiteConfig } from '@/lib/site-config-context'
import { usePageMeta } from '@/lib/use-page-meta'

export default function NotFoundPage() {
  const { config } = useSiteConfig()
  usePageMeta(config.pageMeta.notFound.title, config.pageMeta.notFound.description, config.seo.keywords)

  return (
    <RouteLayout>
      <section className="state-section state-section--not-found section-dark">
        <div className="state-box">
          <span className="state-eyebrow">404 / Page Not Found</span>
          <h1>We could not find that page.</h1>
          <p>
            The route you requested does not exist or may have moved. Explore our plans, equipment inventory,
            programs, or head back to the home page.
          </p>
          <div className="contact-actions">
            <Link className="button button-primary" to="/">
              Back to Home <span>↗</span>
            </Link>
            <Link className="button button-outline" to="/plans">
              View Plans <span>↗</span>
            </Link>
            <Link className="button button-outline" to="/equipment">
              Browse Equipment <span>↗</span>
            </Link>
          </div>
        </div>
      </section>
    </RouteLayout>
  )
}
