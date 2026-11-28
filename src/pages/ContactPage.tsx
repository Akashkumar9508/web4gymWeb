import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { RouteHero, RouteLayout } from '@/components/gym-route'
import { StudioLocationMap } from '@/components/StudioLocationMap'
import { getWhatsAppHref } from '@/data/gymConfig'
import { attachButtonAnimations } from '@/lib/animations'
import { useGSAP } from '@/lib/gsap'
import { resolveDirectionsUrl } from '@/lib/maps'
import { useSiteConfig } from '@/lib/site-config-context'
import { useSmoothScroll } from '@/lib/smooth-scroll'
import { useAsyncData } from '@/lib/use-async-data'
import { usePageMeta } from '@/lib/use-page-meta'
import { gymConfigService } from '@/services/gymConfigService'
import { plansService } from '@/services/plansService'

export default function ContactPage() {
  const { config } = useSiteConfig()
  const { brand, contact, images, pageMeta, seo } = config
  usePageMeta(pageMeta.contact.title, pageMeta.contact.description, seo.keywords)

  const [searchParams] = useSearchParams()
  const { refreshScroll, scrollTo } = useSmoothScroll()
  const formAreaRef = useRef<HTMLDivElement>(null)

  const { data: memberships } = useAsyncData(() => plansService.getAll(), [])

  const initialPlan = searchParams.get('plan') || 'Standard'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phoneInput, setPhoneInput] = useState('')
  const [plan, setPlan] = useState(initialPlan)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const requestedPlan = searchParams.get('plan')
    if (
      requestedPlan &&
      memberships?.some((item) => item.tier.toLowerCase() === requestedPlan.toLowerCase())
    ) {
      const matched = memberships.find(
        (item) => item.tier.toLowerCase() === requestedPlan.toLowerCase(),
      )
      if (matched) setPlan(matched.tier)
    }
  }, [searchParams, memberships])

  useEffect(() => {
    refreshScroll()
  }, [submitted, refreshScroll])

  useGSAP(
    (_context, contextSafe) => {
      const mmButtons = attachButtonAnimations(formAreaRef.current, contextSafe)
      return () => {
        mmButtons?.revert()
      }
    },
    { scope: formAreaRef, dependencies: [submitted], revertOnUpdate: true },
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!name.trim() || !email.trim()) {
      setError('Please enter your name and email address to submit a demo inquiry.')
      return
    }
    setError('')
    void gymConfigService.submitInquiry({
      name: name.trim(),
      email: email.trim(),
      phone: phoneInput.trim() || 'Not provided',
      plan,
      message: message.trim(),
    })
    setSubmitted(true)
  }

  return (
    <RouteLayout>
      <RouteHero
        eyebrow="Start here"
        title="Ready to"
        emphasis="get stronger?"
        copy={`Book a studio visit, compare membership plans, or request personal coaching at ${brand.name}.`}
        image={images.contactHero}
      />

      <section className="contact contact--route">
        <div className="contact-image">
          <img
            src={images.contactShowcase}
            alt="Athlete inside the gym training floor"
            className="contact-media"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="contact-content">
          <div className="section-tag">01 / Visit {brand.name}</div>
          <h2>
            Make your
            <br />
            <em>first move.</em>
          </h2>
          <p>
            Visit us at {contact.address}. Message on WhatsApp, call {contact.phone}, or email {contact.email} to
            schedule your gym tour or trial session.
          </p>
          <div className="contact-actions">
            <a
              className="button button-primary"
              href={getWhatsAppHref(plan, config)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {contact.whatsappLabel} <span>↗</span>
            </a>
            <a className="button button-outline" href={contact.phoneHref}>
              Call {contact.phone} <span>↗</span>
            </a>
            <a className="button button-outline" href={contact.emailHref}>
              Email {contact.email} <span>↗</span>
            </a>
            <button
              type="button"
              className="button button-outline"
              onClick={() => scrollTo('#studio-map')}
            >
              Studio Map <span>↓</span>
            </button>
          </div>

          <div className="contact-details">
            <p>
              <small>Address & Directions</small>
              {contact.addressLine1}
              <br />
              {contact.addressLine2}
              <br />
              <a
                href={resolveDirectionsUrl(contact.mapsHref, contact.mapsEmbedUrl)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.mapsLabel} ↗
              </a>
              <span className="contact-note">{contact.landmarkNote}</span>
            </p>
            <p>
              <small>Email & Phone</small>
              <a href={contact.emailHref}>{contact.email}</a>
              <br />
              {contact.phone}
            </p>
            <p>
              <small>Hours</small>
              {contact.hours}
              <br />
              {contact.hoursDetail}
            </p>
          </div>

          <div ref={formAreaRef}>
            {submitted ? (
              <div className="form-success" role="status">
                <h3>Demo inquiry received</h3>
                <p>
                  Thank you, {name}. Your sample inquiry for the <strong>{plan}</strong> membership has been recorded.
                  In production, connect this form to your ASP.NET Core Web API endpoint.
                </p>
                <button
                  type="button"
                  className="button button-primary"
                  onClick={() => {
                    setSubmitted(false)
                    setName('')
                    setEmail('')
                    setPhoneInput('')
                    setMessage('')
                  }}
                >
                  Send another inquiry <span>↗</span>
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <h3>Book a trial or request membership info</h3>
                <div className="form-grid">
                  <div className="form-field">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Demo Customer Name"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder={contact.email}
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-phone">Phone / WhatsApp</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder={contact.phone}
                      value={phoneInput}
                      onChange={(event) => setPhoneInput(event.target.value)}
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="contact-plan">Membership Plan</label>
                    <select
                      id="contact-plan"
                      value={plan}
                      onChange={(event) => setPlan(event.target.value)}
                    >
                      {(memberships ?? []).map((item) => (
                        <option key={item.id} value={item.tier}>
                          {item.tier} ({item.price})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-field form-field--full">
                    <label htmlFor="contact-message">Fitness Goals / Message</label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      placeholder="Tell us what training program or schedule you are looking for..."
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                    />
                  </div>
                </div>
                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}
                <div className="contact-actions">
                  <button type="submit" className="button button-primary">
                    Submit Inquiry <span>↗</span>
                  </button>
                </div>
                <p className="contact-legal-note">
                  {contact.responsePromise} By submitting, you acknowledge our{' '}
                  <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms">Terms & Conditions</Link>.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <StudioLocationMap />
    </RouteLayout>
  )
}
