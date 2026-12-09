import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { getExposure, getPageCensus } from './census/getCensus'
import { resolveProjectIcons } from './content/projectLinks'

export const PQAI_DESCRIPTION =
  'Tracking Ethereum’s move off elliptic-curve cryptography: the protocol upgrades core developers are building for Hegotá, an onchain census of elliptic-curve usage, and practical guidance for accounts and apps.'

export async function getPqaiData(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'Post-quantum, post-AI',
        description: PQAI_DESCRIPTION,
        url,
        openGraph: {
          image: '/meta-images/pqai/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'PqaiPage',
      props: {
        ...(await getAppLayoutProps()),
        census: await getPageCensus(),
        exposure: getExposure(),
        projectIcons: resolveProjectIcons((u) => manifest.getUrl(u)),
      },
    },
  }
}
