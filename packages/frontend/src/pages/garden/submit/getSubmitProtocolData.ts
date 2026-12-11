import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'

export async function getSubmitProtocolData(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'Submit your protocol',
        description:
          'How to get a protocol reviewed against CROPS: what a review needs before it can start, how it works, and where to submit.',
        url,
        openGraph: {
          image: '/meta-images/submit-your-protocol/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'SubmitProtocolPage',
      props: await getAppLayoutProps(),
    },
  }
}
