import { ps } from '~/server/projects'
import type { Manifest } from '~/utils/Manifest'
import {
  INTERNAL_PROJECT_LINKS,
  type InternalProjectLink,
  type InternalProjectPreview,
} from './projectLinks'

const MAX_DESCRIPTION_CHARS = 180

/** Keep whole sentences so the hover preview never cuts off mid-thought. */
function previewDescription(raw: string | undefined): string | undefined {
  if (!raw) return undefined
  const clean = raw.replace(/\s+/g, ' ').trim()
  if (clean.length <= MAX_DESCRIPTION_CHARS) return clean
  const sentences = clean.split(/(?<=[.!?])\s+/)
  if (sentences.length === 0) {
    return `${clean.slice(0, MAX_DESCRIPTION_CHARS - 1).trimEnd()}…`
  }
  let out = sentences[0] ?? clean
  for (const sentence of sentences.slice(1)) {
    const next = `${out} ${sentence}`
    if (next.length > MAX_DESCRIPTION_CHARS) break
    out = next
  }
  return out
}

async function buildPreview(
  manifest: Manifest,
  link: InternalProjectLink,
): Promise<InternalProjectPreview> {
  const iconUrl = manifest.getUrl(link.iconPath)
  const project = await ps.getProject({
    slug: link.slug,
    optional: [
      'display',
      'scalingInfo',
      'scalingStage',
      'zkCatalogInfo',
      'privacyInfo',
      'defiInfo',
    ],
  })

  if (!project) {
    return {
      href: link.href,
      name: link.slug,
      iconUrl,
      section: link.section,
    }
  }

  const meta: { label: string; value: string }[] = []

  if (link.section === 'Privacy') {
    if (project.privacyInfo?.category.label) {
      meta.push({ label: 'Type', value: project.privacyInfo.category.label })
    }
    const proof = [
      ...(project.zkCatalogInfo?.techStack.snark ?? []),
      ...(project.zkCatalogInfo?.techStack.zkVM ?? []),
    ].map((s) => s.name)
    if (proof.length > 0) {
      meta.push({ label: 'Proof', value: proof.join(', ') })
    }
  } else if (link.section === 'ZK catalog') {
    if (project.zkCatalogInfo?.creator) {
      meta.push({ label: 'Creator', value: project.zkCatalogInfo.creator })
    }
    const stack = project.zkCatalogInfo?.techStack.zkVM?.map((s) => s.name)
    if (stack && stack.length > 0) {
      meta.push({ label: 'Stack', value: stack.join(', ') })
    }
  } else if (link.section === 'Scaling') {
    if (project.scalingInfo?.type) {
      meta.push({ label: 'Type', value: project.scalingInfo.type })
    }
    if (
      project.scalingStage?.stage &&
      project.scalingStage.stage !== 'NotApplicable'
    ) {
      meta.push({ label: 'Stage', value: project.scalingStage.stage })
    }
  } else if (link.section === 'DeFi') {
    if (project.defiInfo?.category) {
      meta.push({ label: 'Category', value: project.defiInfo.category })
    }
  }

  return {
    href: link.href,
    name: project.name,
    iconUrl,
    section: link.section,
    description: previewDescription(project.display?.description),
    meta: meta.length > 0 ? meta : undefined,
  }
}

export async function getProjectPreviews(
  manifest: Manifest,
): Promise<Record<string, InternalProjectPreview>> {
  const entries = await Promise.all(
    Object.values(INTERNAL_PROJECT_LINKS).map(async (link) => [
      link.href,
      await buildPreview(manifest, link),
    ]),
  )
  return Object.fromEntries(entries) as Record<string, InternalProjectPreview>
}
