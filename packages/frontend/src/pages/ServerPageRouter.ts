import express from 'express'
import {
  ClearPageCacheMiddleware,
  PageCacheMiddleware,
} from '~/server/middlewares/PageCacheMiddleware'
import { FrontendInMemoryCache } from '~/utils/FrontendInMemoryCache'
import type { RenderFunction } from '../ssr/types'
import type { Manifest } from '../utils/Manifest'
import { createAboutUsRouter } from './about/AboutUsRouter'
import { createApiMigrationRouter } from './api-migration/ApiMigrationRouter'
import { createAuditsRouter } from './audits/AuditsRouter'
import { createBlobsRouter } from './blobs/BlobsRouter'
import { createBrandKitRouter } from './brand-kit/BrandKitRouter'
import { createChainProjectRouter } from './chain/ChainProjectRouter'
import { createChangelogRouter } from './changelog/ChangelogRouter'
import { createDefiRouter } from './defi/DefiRouter'
import { createDevRouter } from './dev/DevRouter'
import { createDonateRouter } from './donate/DonateRouter'
import { createEthereumProjectRouter } from './ethereum/EthereumProjectRouter'
import { createFaqRouter } from './faq/FaqRouter'
import { createGardenRouter } from './garden/GardenRouter'
import { createGasFeesRouter } from './gas-fees/GasFeesRouter'
import { createGlossaryRouter } from './glossary/GlossaryRouter'
import { createGovernanceRouter } from './governance/GovernanceRouter'
import { createHomeRouter } from './home/HomeRouter'
import { createInteropRouter } from './interop/InteropRouter'
import { createL2Router } from './layer2s/L2Router'
import { createMandateRouter } from './mandate/MandateRouter'
import { createMultisigReportRouter } from './multisig-report/MutlisigReportRouter'
import { createNativeRollupsRouter } from './native-rollups/NativeRollupsRouter'
import { createNewNameRouter } from './new-name/NewNameRouter'
import { NotFoundHandler } from './not-found/NotFoundHandler'
import { createOssificationRouter } from './ossification/OssificationRouter'
import { createPqaiRouter } from './pqai/PqaiRouter'
import { createPrivacyRouter } from './privacy/PrivacyRouter'
import { createPublicationsRouter } from './publications/PublicationsRouter'
import { createStagesRouter } from './stages/StagesRouter'
import { createTermsOfServiceRouter } from './terms-of-service/TermsOfServiceRouter'
import { createTokensRouter } from './tokens/TokensRouter'
import { createZkCatalogRouter } from './zk-catalog/ZkCatalogRouter'

const cache = new FrontendInMemoryCache('createServerPageRouter')

export function createServerPageRouter(
  manifest: Manifest,
  render: RenderFunction,
) {
  const router = express.Router()

  router.use('/', (_, res, next) => {
    const headers = new Headers({
      'Content-Type': 'text/html; charset=utf-8',
    })

    res.setHeaders(headers)
    next()
  })

  // Cloudflare edge-caches HTML only when the origin sends Cache-Control.
  // Routes that must not be cached override it later in the chain.
  router.use('/', PageCacheMiddleware())

  const routers = [
    createHomeRouter,
    createL2Router,
    createInteropRouter,
    createTokensRouter,
    createEthereumProjectRouter,
    // After Ethereum's router: it owns /projects/ethereum.
    createChainProjectRouter,
    createBlobsRouter,
    createGasFeesRouter,
    createZkCatalogRouter,
    createGovernanceRouter,
    createNativeRollupsRouter,
    createPqaiRouter,
    createFaqRouter,
    createGardenRouter,
    createAboutUsRouter,
    createBrandKitRouter,
    createChangelogRouter,
    createDonateRouter,
    createGlossaryRouter,
    createMandateRouter,
    createMultisigReportRouter,
    createNewNameRouter,
    createPrivacyRouter,
    createAuditsRouter,
    createDefiRouter,
    createOssificationRouter,
    createTermsOfServiceRouter,
    createApiMigrationRouter,
    createStagesRouter,
    createPublicationsRouter,
    createDevRouter,
  ]

  for (const createRouter of routers) {
    const subRouter = createRouter(manifest, render, cache)
    if (subRouter) {
      router.use('/', subRouter)
    }
  }

  // Anything reaching here is a 404 and must not be edge-cached.
  router.use('/', ClearPageCacheMiddleware())
  router.use('/', NotFoundHandler(manifest, render))

  return router
}
