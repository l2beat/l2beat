import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { resolveProjectIcons } from '../content/projectLinks'

export const FRAME_TRANSACTIONS_PATH = '/pqai/frame-transactions'

export const FRAME_TRANSACTIONS_DESCRIPTION =
  'How EIP-8141 frame transactions work: execution lifecycle, proof frames, worked examples, gas accounting, public mempool rules, developer checklist, open questions, and devnets.'

export async function getFrameTransactionsData(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'Frame transactions',
        description: FRAME_TRANSACTIONS_DESCRIPTION,
        url,
        openGraph: {
          image: '/meta-images/pqai/frame-transactions/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'FrameTransactionsPage',
      props: {
        ...(await getAppLayoutProps()),
        projectIcons: resolveProjectIcons((u) => manifest.getUrl(u)),
      },
    },
  }
}
