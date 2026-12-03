import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { getWalletIcons } from '../walletIcons'

export async function getOverpayPageData(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  const appLayoutProps = await getAppLayoutProps()
  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'How much did I overpay?',
        description:
          'Paste an Ethereum address, ENS name or .gwei name to see what its latest transactions, from the past year, tipped above our estimated tip at the time.',
        url,
        openGraph: { image: '/meta-images/gas-fees/opengraph-image.png' },
      }),
    },
    ssr: {
      page: 'OverpayPage',
      props: {
        ...appLayoutProps,
        walletIcons: getWalletIcons(manifest),
      },
    },
  }
}
