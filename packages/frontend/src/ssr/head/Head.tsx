import { SITE_NAME } from '~/consts/siteName'
import { env } from '~/env'
import { OVERPAY_ADDRESS_PARAM } from '~/pages/gas-fees/paths'
import { jsonForInlineScript } from '~/utils/jsonForInlineScript'
import type { Manifest } from '~/utils/Manifest'
import { FontStyles } from './FontStyles'
import { fonts } from './fonts'
import type { Metadata } from './getMetadata'
import { speculationRules } from './speculationRules'

export interface HeadProps {
  manifest: Manifest
  metadata: Metadata
}

const size = {
  width: 1200,
  height: 630,
}

/**
 * An OpenPanel event filter that cuts the fragment off a tracked page URL
 * when it holds an address. The overpay check keeps the checked address after
 * the # so that it stays in the reader's browser; analytics sends the whole
 * URL on with every event.
 */
const DROP_ADDRESS_FRAGMENT = `function(e){var p=e&&e.payload&&e.payload.properties;var i=p&&typeof p.__path==='string'?p.__path.indexOf('#'):-1;if(i>=0){try{if(new URLSearchParams(p.__path.slice(i+1)).has('${OVERPAY_ADDRESS_PARAM}'))p.__path=p.__path.slice(0,i)}catch(_){p.__path=p.__path.slice(0,i)}}return true}`

export function Head({ manifest, metadata }: HeadProps) {
  return (
    <>
      <meta charSet="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <FontStyles fonts={fonts} manifest={manifest} />
      {/*
        icon.svg is the only declared favicon: Chrome picks any raster rel="icon"
        over an SVG one regardless of order or sizes, and the SVG stays sharp at
        every tab size. Browsers without SVG favicon support fall back to
        /favicon.ico via the root convention, and both raster files are still
        served from static/.
      */}
      <link
        rel="icon"
        type="image/svg+xml"
        href={manifest.getUrl('/icon.svg')}
      />
      <link
        rel="apple-touch-icon"
        href={manifest.getUrl('/apple-icon.png')}
        type="image/png"
        sizes="180x180"
      />

      <title>{metadata.title}</title>
      <meta name="description" content={metadata.description} />
      <link rel="canonical" href={metadata.canonicalUrl} />
      {metadata.markdownAlternateUrl && (
        <link
          rel="alternate"
          type="text/markdown"
          href={metadata.markdownAlternateUrl}
        />
      )}
      {(metadata.excludeFromSearchEngines ||
        env.DEPLOYMENT_ENV !== 'production') && (
        <meta name="robots" content="noindex" />
      )}

      <OpengraphMeta {...metadata} />
      <TwitterMeta {...metadata} />
      {metadata.structuredData.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonForInlineScript({
              '@context': 'https://schema.org',
              ...data,
            }),
          }}
        />
      ))}
      <script
        type="speculationrules"
        dangerouslySetInnerHTML={{
          __html: jsonForInlineScript(speculationRules),
        }}
      />
      {env.CLIENT_SIDE_OPENPANEL_CLIENT_ID && (
        <>
          <script
            dangerouslySetInnerHTML={{
              __html: `window.op=window.op||function(){var n=[];return new Proxy(function(){arguments.length&&n.push([].slice.call(arguments))},{get:function(t,r){return"q"===r?n:function(){n.push([r].concat([].slice.call(arguments)))}} ,has:function(t,r){return"q"===r}}) }();
                  window.op('init', {
                    clientId: '${env.CLIENT_SIDE_OPENPANEL_CLIENT_ID}',
                    apiUrl: 'https://opapi.ethbeat.org',
                    trackScreenViews: true,
                    trackOutgoingLinks: true,
                    trackAttributes: true,
                    filter: ${DROP_ADDRESS_FRAGMENT},
                  });`,
            }}
          />
          <script src="https://analytics.ethbeat.org/op1.js" defer async />
        </>
      )}
    </>
  )
}

function OpengraphMeta({
  openGraph: opengraph,
  title,
  description,
  url,
}: Metadata) {
  return (
    <>
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={SITE_NAME} />
      {<meta property="og:type" content={opengraph.type} />}
      <meta property="og:image" content={opengraph.image} />
      <meta property="og:image:width" content={size.width.toString()} />
      <meta property="og:image:height" content={size.height.toString()} />
      <meta property="og:image:type" content="image/png" />
    </>
  )
}

function TwitterMeta({ title, description, openGraph: opengraph }: Metadata) {
  return (
    <>
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={opengraph.image} />
      <meta name="twitter:image:type" content="image/png" />
      <meta name="twitter:image:width" content={size.width.toString()} />
      <meta name="twitter:image:height" content={size.height.toString()} />
    </>
  )
}
