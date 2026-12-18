import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { LEANSPHINCS_PATH } from '../pqaiPaths'
import { GUIDE_DESCRIPTION } from './content'
import { renderLeanSphincsMarkdown } from './renderLeanSphincsMarkdown'

export async function getLeanSphincsData(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  const appLayoutProps = await getAppLayoutProps()
  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'leanSPHINCS',
        description: GUIDE_DESCRIPTION,
        url,
        openGraph: {
          image: `/meta-images${LEANSPHINCS_PATH}/opengraph-image.png`,
        },
      }),
    },
    ssr: { page: 'LeanSphincsPage', props: appLayoutProps },
  }
}

// It verifies the known answer while rendering, so it is rendered once.
let markdown: string | undefined

/** A promise, as the markdown routes expect, though nothing is read. */
export function getLeanSphincsMarkdown() {
  markdown ??= `${renderLeanSphincsMarkdown(`${PRODUCTION_ORIGIN}${LEANSPHINCS_PATH}`)}\n`
  return Promise.resolve(markdown)
}
