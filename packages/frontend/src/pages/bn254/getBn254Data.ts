import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getCachedBn254Exposure } from '~/server/features/bn254/getBn254Exposure'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { BN254_META_DESCRIPTION, BN254_TITLE } from './bn254Copy'

export async function getBn254Data(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  const [appLayoutProps, exposure] = await Promise.all([
    getAppLayoutProps(),
    getCachedBn254Exposure(),
  ])

  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: BN254_TITLE,
        description: BN254_META_DESCRIPTION,
        url,
        openGraph: {
          image: '/meta-images/bn254/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'Bn254Page',
      props: {
        ...appLayoutProps,
        exposure,
      },
    },
  }
}
