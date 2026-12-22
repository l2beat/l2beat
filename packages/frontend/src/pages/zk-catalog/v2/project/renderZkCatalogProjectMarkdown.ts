import type { ZkCatalogTag } from '@l2beat/config'
import compact from 'lodash/compact'
import uniq from 'lodash/uniq'
import type { ProjectZkCatalogEntry } from '~/server/features/zk-catalog/project/getZkCatalogProjectEntry'
import type { TrustedSetupsByProofSystem } from '~/server/features/zk-catalog/utils/getTrustedSetupsWithVerifiersAndAttesters'
import { formatChange, formatUsd } from '~/server/markdown/markdown'
import {
  getProjectStatusWarnings,
  renderProjectMarkdown,
} from '~/server/markdown/renderProjectMarkdown'
import {
  describeProofSystemTrustedSetups,
  formatTag,
  formatVerifierCounts,
} from '~/server/markdown/zkSectionBodies'
import { getProjectPath } from '~/utils/project/getProjectPath'
import type {
  ZkCatalogMergedSummary,
  ZkCatalogSummary,
} from './components/header/ZkCatalogProjectSummary'

/** The markdown alternate of the ZK catalog project page, from the entry the HTML page renders. */
export function renderZkCatalogProjectMarkdown(
  entry: ProjectZkCatalogEntry,
): string {
  return renderProjectMarkdown({
    name: entry.name,
    pagePath: getProjectPath(entry.slug),
    summary: {
      warnings: compact([
        ...getProjectStatusWarnings(entry),
        entry.header.emergencyWarning,
        entry.header.redWarning?.text,
        ...entry.header.trustedSetupWarnings,
        entry.header.warning,
      ]),
      facts: getFacts(entry),
      // The page has no risk rosette: trusted setup risks are facts instead.
      risks: [],
      description: entry.header.description,
    },
    header: { links: entry.header.links },
    sections: entry.sections,
    apiLinks: {},
  })
}

/** Labels follow the header and the summary block at the top of the HTML page. */
function getFacts({ creator, header }: ProjectZkCatalogEntry) {
  return compact([
    creator && { label: 'Creator', value: creator },
    header.tvs.value > 0 && {
      label: 'Total Value Secured',
      value: `${formatUsd(header.tvs.value)} (${formatChange(header.tvs.change, header.tvs.changePeriod)})`,
    },
    ...Object.values(header.trustedSetupsByProofSystem).map((proofSystem) =>
      getTrustedSetupsFact(proofSystem),
    ),
    ...getTechStackFacts(header),
  ])
}

/**
 * What the summary of a page built on another section shows of the project.
 * That page rates the trusted setup itself, so here are only the proofs.
 */
export function getZkCatalogSummaryFacts(zkCatalog: ZkCatalogMergedSummary) {
  return compact([
    zkCatalog.creator !== undefined && {
      label: 'Creator',
      value: zkCatalog.creator,
    },
    ...Object.values(zkCatalog.trustedSetupsByProofSystem).flatMap(
      ({ trustedSetups: [setup], verifiers }) =>
        setup
          ? [
              { label: 'Proof system', value: formatTag(setup.proofSystem) },
              { label: 'Verifiers', value: formatVerifierCounts(verifiers) },
            ]
          : [],
    ),
    ...getTechStackFacts(zkCatalog),
  ])
}

function getTechStackFacts({ techStack }: Pick<ZkCatalogSummary, 'techStack'>) {
  const { zkVM = [], snark = [], finalWrap = [] } = techStack
  const zkVMTags = [...zkVM, ...snark]
  return compact([
    zkVMTags.length > 0 && {
      label: 'Main prover',
      value: zkVMTags.map(formatTag).join(', '),
      warnings: getTagWarnings(zkVMTags),
    },
    finalWrap.length > 0 && {
      label: 'Final wrap',
      value: finalWrap.map(formatTag).join(', '),
      warnings: getTagWarnings(finalWrap),
    },
  ])
}

/** The warning icons the HTML tags carry, e.g. on BN254. */
function getTagWarnings(tags: ZkCatalogTag[]) {
  return uniq(compact(tags.map((tag) => tag.warning)))
}

function getTrustedSetupsFact(
  proofSystemSetups: TrustedSetupsByProofSystem[string],
) {
  const described = describeProofSystemTrustedSetups(proofSystemSetups)
  return (
    described && {
      label: `Trusted setups for ${described.proofSystem}`,
      details: described.details,
    }
  )
}
