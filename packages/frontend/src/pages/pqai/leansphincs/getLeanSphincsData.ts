import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'

export const LEANSPHINCS_PATH = '/pqai/leansphincs'

export const LEANSPHINCS_DESCRIPTION =
  'A seven-level interactive guide to leanSPHINCS, the formally verified hash-based signature scheme proposed for native verification in EIP-8141, from core intuition down to every hash in its Lean spec.'

export async function getLeanSphincsData(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'leanSPHINCS',
        description: LEANSPHINCS_DESCRIPTION,
        url,
        openGraph: {
          image: '/meta-images/pqai/leansphincs/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'LeanSphincsPage',
      props: {
        ...(await getAppLayoutProps()),
      },
    },
  }
}
