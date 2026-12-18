import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { PRODUCTION_ORIGIN } from '~/consts/productionOrigin'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { FRAME_TRANSACTIONS_PATH } from '../pqaiPaths'
import { GUIDE_DESCRIPTION } from './content/guide'
import { renderFrameTransactionsMarkdown } from './renderFrameTransactionsMarkdown'

export async function getFrameTransactionsData(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  const appLayoutProps = await getAppLayoutProps()
  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'Frame transactions',
        description: GUIDE_DESCRIPTION,
        url,
        openGraph: {
          image: `/meta-images${FRAME_TRANSACTIONS_PATH}/opengraph-image.png`,
        },
      }),
    },
    ssr: { page: 'FrameTransactionsPage', props: appLayoutProps },
  }
}

/** A promise, as the markdown routes expect, though nothing is read. */
export function getFrameTransactionsMarkdown() {
  return Promise.resolve(
    `${renderFrameTransactionsMarkdown(`${PRODUCTION_ORIGIN}${FRAME_TRANSACTIONS_PATH}`)}\n`,
  )
}
