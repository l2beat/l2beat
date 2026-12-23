import { getAppLayoutProps } from '~/common/getAppLayoutProps'
import type { CollectionEntry } from '~/content/getCollection'
import type { RenderData } from '~/ssr/types'
import type { Manifest } from '~/utils/Manifest'
import { getOtherPublicationHead } from '../other-publications/getOtherPublicationData'
import { getOtherPublicationEntry } from '../other-publications/utils/getOtherPublicationEntry'
import { splitArticle } from './splitArticle'

/** A publication like any other, but with interactive maps between its paragraphs. */
export async function getRidingThePrivateLineData(
  manifest: Manifest,
  publicationEntry: CollectionEntry<'other-publications'>,
  url: string,
): Promise<RenderData> {
  const appLayoutProps = await getAppLayoutProps()
  const publication = getOtherPublicationEntry(publicationEntry)
  return {
    head: getOtherPublicationHead(manifest, publicationEntry, publication, url),
    ssr: {
      page: 'RidingThePrivateLinePage',
      props: {
        ...appLayoutProps,
        publication,
        parts: splitArticle(publicationEntry.content),
      },
    },
  }
}
