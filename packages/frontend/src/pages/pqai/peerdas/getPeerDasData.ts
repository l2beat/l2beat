import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import { getMetadata } from '~/ssr/head/getMetadata'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'

export const PEERDAS_PATH = '/pqai/peerdas'

export const PEERDAS_DESCRIPTION =
  'A six-level interactive guide to Post-Quantum PeerDAS (EIP-8479): Merkle blob commitments, LeanDA Reed–Solomon STARK proofs, eth/76 Sparse Blobpool path omission, and what changes for Ethereum rollups.'

export async function getPeerDasData(
  manifest: Manifest,
  url: string,
): Promise<RenderData> {
  return {
    head: {
      manifest,
      metadata: getMetadata(manifest, {
        name: 'Post-Quantum PeerDAS',
        description: PEERDAS_DESCRIPTION,
        url,
        openGraph: {
          image: '/meta-images/pqai/opengraph-image.png',
        },
      }),
    },
    ssr: {
      page: 'PqPeerDasPage',
      props: {
        ...(await getAppLayoutProps()),
      },
    },
  }
}
