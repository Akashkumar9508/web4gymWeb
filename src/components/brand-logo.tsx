import { siteConfig } from '@/config/site-config'

export function BrandLogo() {
  const { brand } = siteConfig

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
