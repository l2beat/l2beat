import type { Project, ProjectZkCatalogInfo } from '@l2beat/config'
import { ProjectId } from '@l2beat/shared-pure'
import { expect } from 'earl'
import { attachTrustedSetups } from './getPrivacyProjects'

describe(attachTrustedSetups.name, () => {
  const trustedSetups = [
    { id: 'ts', name: 'TS', risk: 'green' },
  ] as unknown as ProjectZkCatalogInfo['trustedSetups']
  const zkCatalogProject = {
    id: ProjectId('zk'),
    zkCatalogInfo: { trustedSetups },
  } as unknown as Project<'zkCatalogInfo'>

  function privacyProject(privacyInfo: object, zkCatalogInfo?: object) {
    return { id: ProjectId('p'), privacyInfo, zkCatalogInfo } as never
  }

  it('prefers own zkCatalogInfo', () => {
    const own = [
      { id: 'own' },
    ] as unknown as ProjectZkCatalogInfo['trustedSetups']
    const [result] = attachTrustedSetups(
      [
        privacyProject(
          { zkCatalogIds: [ProjectId('zk')] },
          { trustedSetups: own },
        ),
      ],
      [zkCatalogProject],
    )
    expect(result?.trustedSetups).toEqual(own)
  })

  it('borrows trusted setups from the linked zk catalog project', () => {
    const [result] = attachTrustedSetups(
      [privacyProject({ zkCatalogIds: [ProjectId('zk')] })],
      [zkCatalogProject],
    )
    expect(result?.trustedSetups).toEqual(trustedSetups)
  })

  it('lists the setups of several zk catalog projects in the given order', () => {
    const other = [
      { id: 'other' },
    ] as unknown as ProjectZkCatalogInfo['trustedSetups']
    const otherProject = {
      id: ProjectId('other'),
      zkCatalogInfo: { trustedSetups: other },
    } as unknown as Project<'zkCatalogInfo'>
    const [result] = attachTrustedSetups(
      [
        privacyProject({
          zkCatalogIds: [ProjectId('zk'), ProjectId('other')],
        }),
      ],
      [otherProject, zkCatalogProject],
    )
    expect(result?.trustedSetups).toEqual([...trustedSetups, ...other])
  })

  it('returns no trusted setups when nothing is linked', () => {
    const [result] = attachTrustedSetups([privacyProject({})], [])
    expect(result?.trustedSetups).toEqual([])
  })
})
