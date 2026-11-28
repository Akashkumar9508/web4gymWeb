export const DEFAULT_GOOGLE_MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.97198935031!2d86.16199877376484!3d23.699013194012146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f423c79a4194a1%3A0xca46afdc80c95294!2sFITNESSPLACE%20GYM!5e1!3m2!1sen!2sin!4v1795845560828!5m2!1sen!2sin'

/**
 * Accepts either a raw Google Maps embed URL or a full `<iframe src="..."></iframe>` HTML snippet
 * copied from Google Maps "Embed a map", validates it as an HTTPS Google Maps embed URL, and returns
 * the clean `src` string (or empty string if invalid).
 */
export function extractGoogleMapsEmbedSrc(raw?: string | null): string {
  if (!raw) return ''
  const trimmed = raw.trim()
  if (!trimmed) return ''

  let candidate = trimmed
  if (trimmed.toLowerCase().includes('<iframe')) {
    const match = /src\s*=\s*["']([^"']+)["']/i.exec(trimmed)
    candidate = match?.[1]?.trim() ?? ''
  }

  if (!candidate) return ''

  try {
    const parsed = new URL(candidate)
    if (parsed.protocol !== 'https:') return ''

    const host = parsed.hostname.toLowerCase()
    const isGoogleDomain =
      host === 'www.google.com' ||
      host === 'maps.google.com' ||
      host.endsWith('.google.com')
    if (!isGoogleDomain) return ''

    const isEmbedPath =
      parsed.pathname.includes('/maps/embed') ||
      parsed.searchParams.get('output') === 'embed'
    if (!isEmbedPath) return ''

    return parsed.toString()
  } catch {
    return ''
  }
}

/**
 * Derives a clean direct Google Maps directions URL when the configured `mapsHref`
 * is still a placeholder or missing, falling back to `contact.mapsHref` cleanly.
 */
export function resolveDirectionsUrl(mapsHref?: string, embedSrc?: string): string {
  const cleanHref = mapsHref?.trim() ?? ''
  const isPlaceholder =
    !cleanHref || cleanHref.includes('Your+Gym+Address') || cleanHref.includes('Your%20Gym')

  if (!isPlaceholder) {
    return cleanHref
  }

  const validEmbed = extractGoogleMapsEmbedSrc(embedSrc)
  if (validEmbed) {
    const latMatch = /!3d(-?\d+(?:\.\d+)?)/.exec(validEmbed)
    const lngMatch = /!2d(-?\d+(?:\.\d+)?)/.exec(validEmbed)
    if (latMatch && lngMatch) {
      return `https://www.google.com/maps/search/?api=1&query=${latMatch[1]},${lngMatch[1]}`
    }
  }

  return cleanHref || 'https://maps.google.com'
}
