import type { TableReadyValue } from '@l2beat/config'
import { formatCurrency, formatSeconds } from '@l2beat/shared-pure'
import { BN254_SECTIONS } from '~/pages/bn254/bn254Copy'
import type {
  Bn254PrivacyEntry,
  Bn254ProverEntry,
  Bn254ScalingEntry,
  Bn254TvsValue,
} from '~/server/features/bn254/buildBn254Exposure'
import { getCachedBn254Exposure } from '~/server/features/bn254/getBn254Exposure'
import {
  type LinkListSection,
  type MarkdownLink,
  withFacts,
} from '../listPageMarkdown'

/** The page's sections in its order, each listed by value secured as on the page. */
export async function getBn254ListSections(): Promise<LinkListSection[]> {
  const exposure = await getCachedBn254Exposure()
  return [
    {
      heading: `${BN254_SECTIONS.immutablePrivacy.title} (/privacy/projects/{slug})`,
      description: BN254_SECTIONS.immutablePrivacy.description,
      links: exposure.immutablePrivacy.map(privacyLink),
    },
    {
      heading: `${BN254_SECTIONS.upgradeablePrivacy.title} (/privacy/projects/{slug})`,
      description: BN254_SECTIONS.upgradeablePrivacy.description,
      links: exposure.upgradeablePrivacy.map(privacyLink),
    },
    {
      heading: `${BN254_SECTIONS.scaling.title} (/layer2s/projects/{slug})`,
      description: BN254_SECTIONS.scaling.description,
      links: exposure.scaling.map(scalingLink),
    },
    {
      heading: `${BN254_SECTIONS.otherProvers.title} (/zk-catalog/{slug})`,
      description: BN254_SECTIONS.otherProvers.description,
      links: exposure.otherProvers.map(proverLink),
    },
  ].filter((section) => section.links.length > 0)
}

function privacyLink(entry: Bn254PrivacyEntry): MarkdownLink {
  return {
    name: entry.name,
    path: entry.href as `/${string}`,
    description: withFacts('', [
      provers(entry),
      tvs(entry.tvs),
      fact('onchain exit window', entry.onchainExitWindow),
      fact('after an elliptic-curve break', entry.ellipticCurveBreak),
    ]),
  }
}

function scalingLink(entry: Bn254ScalingEntry): MarkdownLink {
  return {
    name: entry.name,
    path: entry.href as `/${string}`,
    description: withFacts('', [
      provers(entry),
      tvs(entry.tvs),
      entry.stage.stage !== 'NotApplicable' && `stage: ${entry.stage.stage}`,
      fact('state validation', entry.stateValidation),
      entry.executionDelay !== undefined &&
        `execution delay: ${entry.executionDelay === 0 ? 'none' : formatSeconds(entry.executionDelay)}`,
      fact('proposer failure', entry.proposerFailure),
      fact('exit window', entry.exitWindow),
    ]),
  }
}

function proverLink(entry: Bn254ProverEntry): MarkdownLink {
  return {
    name: entry.name,
    path: entry.href as `/${string}`,
    description: withFacts('', [
      `curves: ${entry.curves.join(', ') || 'none (hash-based)'}`,
      `live projects: ${entry.numberOfProjects}`,
      entry.tvs === undefined
        ? 'TVS not tracked'
        : `TVS ${formatCurrency(entry.tvs, 'usd')}`,
    ]),
  }
}

function provers(entry: Bn254PrivacyEntry | Bn254ScalingEntry) {
  const bn254 = entry.provers.filter((p) => p.usesBn254).map((p) => p.name)
  const other = entry.provers.filter((p) => !p.usesBn254).map((p) => p.name)
  return [
    `BN254 proof system: ${bn254.join(', ')}`,
    other.length > 0 && `also proven by ${other.join(', ')}`,
  ]
    .filter(Boolean)
    .join(', ')
}

function tvs(value: Bn254TvsValue) {
  if (value.value === undefined) return 'TVS not tracked'
  return `TVS ${formatCurrency(value.value, 'usd')}${value.syncWarning ? ' (out of date)' : ''}`
}

function fact(label: string, value: TableReadyValue | undefined) {
  return value && `${label}: ${value.value}`
}
