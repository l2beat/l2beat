import { hydrateRoot } from 'react-dom/client'
import { keepReadingPlace } from '~/utils/keepReadingPlace'
import { linkGlossaryTerms } from '~/utils/markdown/glossaryPlugin'
import { watchThemeChanges } from '~/utils/theme'
import { getPageElement } from '../pages/getPageElement'
import { installSpeculationRules } from './head/speculationRules'
import { getSsrData } from './pageDataScripts'

async function main() {
  const root = document.getElementById('root')
  if (root === null) {
    throw new Error('Root element missing')
  }
  const ssrData = getSsrData()
  const pageElement = await getPageElement(
    ssrData,
    linkGlossaryTerms(ssrData.glossaryTerms),
  )

  hydrateRoot(root, pageElement)
  watchThemeChanges()
  keepReadingPlace()
  installSpeculationRules()
}

void main().catch((error) => {
  console.error('[ClientEntry] Failed to hydrate', error)
})
