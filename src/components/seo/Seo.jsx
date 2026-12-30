import { site } from '../../data/portfolio'

/**
 * Uses React 19's built-in document metadata support.
 * Title/meta/link tags rendered here are hoisted to <head>.
 */
export default function Seo({ title, description, path = '' }) {
  const fullTitle = title
    ? `${title} | ${site.shortName}`
    : `${site.name} | ${site.title}`
  const desc = description || site.seo.description
  const url = site.seo.url ? `${site.seo.url}${path}` : ''

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      {url ? <link rel="canonical" href={url} /> : null}
      {url ? <meta property="og:url" content={url} /> : null}
    </>
  )
}
