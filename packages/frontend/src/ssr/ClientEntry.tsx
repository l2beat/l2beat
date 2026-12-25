import { hydrateRoot } from 'react-dom/client'
import { startDeferredModules } from '~/utils/deferredModule'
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

  // First, so they download while hydration keeps the CPU busy
  void startDeferredModules()
  hydrateRoot(root, pageElement)
  watchThemeChanges()
  installSpeculationRules()
}

void main().catch((error) => {
  console.error('[ClientEntry] Failed to hydrate', error)
})
