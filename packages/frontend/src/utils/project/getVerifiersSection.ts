import type { Project, ProjectZkCatalogInfo } from '@l2beat/config'
import { ChainSpecificAddress, type EthereumAddress } from '@l2beat/shared-pure'
import uniqBy from 'lodash/uniqBy'
import type { UsedInProjectWithIcon } from '~/components/ProjectsUsedIn'
import type { VerifiersSectionProps } from '~/components/projects/sections/verifiers/VerifiersSection'
import { env } from '~/env'
import type { SevenDayTvsBreakdown } from '~/server/features/layer2s/tvs/get7dTvsBreakdown'
import { getZkCatalogLogo } from '~/server/features/zk-catalog/getZkCatalogLogo'
import { getProjectsUsedIn } from '~/server/features/zk-catalog/utils/getTrustedSetupsWithVerifiersAndAttesters'
import { ps } from '~/server/projects'
import { manifest } from '~/utils/Manifest'
import type { ProjectSectionProps } from '../../components/projects/sections/types'
import type { ContractUtils } from './contracts-and-permissions/getContractUtils'
import type { ProjectWithPageMetadata } from './getProjectUrl'

function plainDeploymentAddress(
  address: EthereumAddress | string,
): EthereumAddress {
  return ChainSpecificAddress.check(address)
    ? ChainSpecificAddress.address(address)
    : (address as EthereumAddress)
}

export async function getVerifiersSection(
  verifierHashes: ProjectZkCatalogInfo['verifierHashes'],
  contractUtils: ContractUtils,
  allProjects: ProjectWithPageMetadata[],
  tvs: SevenDayTvsBreakdown,
): Promise<Omit<VerifiersSectionProps, keyof ProjectSectionProps | 'variant'>> {
  const projects = await ps.getProjects({
    select: ['chainConfig'],
  })
  const byProofSystem: Record<
    string,
    VerifiersSectionProps['proofSystemVerifiers'][number]
  > = {}

  for (const verifier of verifierHashes) {
    const key = `${verifier.proofSystem.type}-${verifier.proofSystem.id}`
    const proofSystemVerifiers = byProofSystem[key]

    const attesters = verifier.attesters?.map((attester) => {
      const icon = getZkCatalogLogo(attester.id)
      return {
        ...attester,
        icon: icon.light,
        iconDark: icon.dark,
      }
    })

    const knownDeployments = verifier.knownDeployments.map((d) => {
      const chain = ChainSpecificAddress.longChain(d.address)
      const chainProject = projects.find((p) => p.id === chain)
      const explorerUrl = chainProject?.chainConfig.explorerUrl
      const addressKey = plainDeploymentAddress(d.address)
      const usedIn = d.overrideUsedIn
        ? getProjectsUsedIn(d.overrideUsedIn, allProjects)
        : contractUtils.getUsedIn(
            ChainSpecificAddress.longChain(d.address),
            addressKey,
          )
      return {
        url: explorerUrl
          ? `${explorerUrl}/address/${addressKey}#code`
          : undefined,
        address: addressKey,
        chainId: chain,
        chain: chainProject?.name ?? chain,
        chainIcon: manifest.getUrl(`/icons/${chainProject?.slug ?? chain}.png`),
        // getUsedIn returns a list every page shares, so sorting it in place
        // would make mock pages depend on which ones were opened before
        projectsUsedIn: (env.MOCK ? [...usedIn] : usedIn).sort(
          tvsComparator(allProjects, tvs),
        ),
      }
    })

    const projectsUsedIn = uniqBy(
      knownDeployments.flatMap((d) => d.projectsUsedIn),
      (u) => u.id,
    ).sort(tvsComparator(allProjects, tvs))

    if (!proofSystemVerifiers) {
      byProofSystem[key] = {
        proofSystem: verifier.proofSystem,
        verifierHashes: [
          {
            ...verifier,
            projectsUsedIn,
            attesters,
            knownDeployments,
            description: verifier.description,
          },
        ],
      }
    } else {
      proofSystemVerifiers.verifierHashes.push({
        ...verifier,
        projectsUsedIn,
        attesters,
        knownDeployments,
        description: verifier.description,
      })
    }
  }
  return {
    proofSystemVerifiers: Object.values(byProofSystem),
  }
}

export function tvsComparator(
  allProjects: Project<never, 'daBridge'>[],
  tvs: SevenDayTvsBreakdown,
) {
  const getTvs = (projectId: string): number => {
    const project = allProjects.find((p) => p.id === projectId)
    if (project?.daBridge) {
      return project.daBridge.usedIn.reduce(
        (acc, p) => acc + (tvs.projects[p.id]?.breakdown.total ?? 0),
        0,
      )
    }
    return tvs.projects[projectId]?.breakdown.total ?? 0
  }

  return (a: UsedInProjectWithIcon, b: UsedInProjectWithIcon) =>
    getTvs(b.id) - getTvs(a.id)
}
