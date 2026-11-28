import { useState } from 'react'
import { Check, Copy, MapPin, Navigation } from 'lucide-react'
import { useSiteConfig } from '@/lib/site-config-context'
import {
  DEFAULT_GOOGLE_MAPS_EMBED_URL,
  extractGoogleMapsEmbedSrc,
  resolveDirectionsUrl,
} from '@/lib/maps'

export function StudioLocationMap() {
  const { config } = useSiteConfig()
  const { brand, contact } = config

  const [iframeLoaded, setIframeLoaded] = useState(false)
  const [copied, setCopied] = useState(false)

  const embedSrc =
    extractGoogleMapsEmbedSrc(contact.mapsEmbedUrl) || DEFAULT_GOOGLE_MAPS_EMBED_URL
  const directionsUrl = resolveDirectionsUrl(contact.mapsHref, embedSrc)

  const displayAddress = [contact.addressLine1, contact.addressLine2]
    .filter(Boolean)
    .join(', ')

  async function handleCopyAddress() {
    const text = [brand.name, displayAddress || contact.address].filter(Boolean).join(' — ')
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <section
      id="studio-map"
      className="contact-map-section section-dark"
      aria-labelledby="studio-map-heading"
    >
      <div className="contact-map-inner">
        <div className="contact-map-header">
          <div className="section-tag">02 / Studio Location</div>
          <h2 id="studio-map-heading">
            Find <em>us here.</em>
          </h2>
        </div>

        <div className="contact-map-shell">
          <div className="contact-map-viewport">
            {!iframeLoaded && (
              <div className="contact-map-skeleton" aria-hidden="true">
                <span>Loading map…</span>
              </div>
            )}
            <iframe
              src={embedSrc}
              title={`${brand.name} Google Map location`}
              className={`contact-map-iframe ${iframeLoaded ? 'is-loaded' : ''}`}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setIframeLoaded(true)}
            />
          </div>

          <div className="contact-map-bar">
            <div className="contact-map-bar-info">
              <MapPin size={16} className="contact-map-pin-icon" aria-hidden="true" />
              <div>
                <p className="contact-map-bar-address">
                  <strong>{brand.name}</strong>
                  {displayAddress ? ` · ${displayAddress}` : ''}
                </p>
                {contact.landmarkNote && (
                  <p className="contact-map-bar-note">{contact.landmarkNote}</p>
                )}
              </div>
            </div>

            <div className="contact-map-bar-actions">
              <button
                type="button"
                className="button button-outline button-sm contact-map-btn"
                onClick={() => void handleCopyAddress()}
              >
                {copied ? (
                  <>
                    <Check size={13} aria-hidden="true" /> Address Copied
                  </>
                ) : (
                  <>
                    <Copy size={13} aria-hidden="true" /> Copy Address
                  </>
                )}
              </button>
              <a
                className="button button-primary button-sm contact-map-btn"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation size={13} aria-hidden="true" />
                {contact.mapsLabel || 'Get Directions'} ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
