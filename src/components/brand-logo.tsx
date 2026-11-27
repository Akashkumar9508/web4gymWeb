import { useSiteConfig } from '@/lib/site-config-context'

export function BrandLogo() {
  const { config } = useSiteConfig()
  const { brand } = config

  if (brand.logoSrc) {
    return (
      <>
        <img src={brand.logoSrc} alt={brand.logoAlt} className="brand-image-logo" />
        <span>
          {brand.namePrefix} <b>{brand.nameHighlight}</b>
          <small>{brand.tagline}</small>
        </span>
      </>
    )
  }

  return (
    <>
      <span className="brand-mark" aria-hidden="true">
        {brand.monogram}
      </span>
      <span>
        {brand.namePrefix} <b>{brand.nameHighlight}</b>
        <small>{brand.tagline}</small>
      </span>
    </>
  )
}
