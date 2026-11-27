import { Link } from 'react-router-dom'
import { FaqAccordion } from '@/components/faq-accordion'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { getWhatsAppHref } from '@/data/gymConfig'
import { useSiteConfig } from '@/lib/site-config-context'
import { usePageMeta } from '@/lib/use-page-meta'

export default function FaqPage() {
  const { config } = useSiteConfig()
  const { brand, contact, images, pageMeta, seo } = config
  usePageMeta(pageMeta.faq.title, pageMeta.faq.description, seo.keywords)

  return (
    <RouteLayout>
      <RouteHero
        eyebrow={`Questions & Answers — ${brand.name}`}
        title="Everything"
        emphasis="made clear."
        copy="Answers to common questions about trial workouts, Basic/Standard/Premium plans, and getting started."
        image={images.aboutHero}
      />

      <FaqAccordion
        sectionClassName="faq-section section-light"
        tag="01 / Frequently asked"
        heading="Before you"
        emphasis="visit."
        copy="Replace these sample answers with your client’s exact trial, billing, and studio policies."
      />

      <section className="intro section-dark">
        <div className="section-tag">02 / Still unsure?</div>
        <div className="intro-grid">
          <h2>
            Ask our team
            <br />
            <span>directly.</span>
          </h2>
          <div>
            <p className="lead">
              Prefer a quick reply on WhatsApp or a guided gym tour before picking a membership? Reach out anytime.
            </p>
            <div className="contact-actions">
              <Link className="button button-primary" to="/contact">
                Book a trial visit <span>↗</span>
              </Link>
              <a
                className="button button-outline"
                href={getWhatsAppHref(undefined, config)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.whatsappLabel} <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </RouteLayout>
  )
}
