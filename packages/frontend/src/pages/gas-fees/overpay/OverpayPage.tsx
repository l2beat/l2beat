import type { GasFeesWallet } from '@l2beat/database'
import { useRef } from 'react'
import { Breadcrumbs } from '~/components/Breadcrumbs'
import { CustomLink } from '~/components/link/CustomLink'
import { MainPageHeader } from '~/components/MainPageHeader'
import { PrimaryCard } from '~/components/primary-card/PrimaryCard'
import { AppLayout, type AppLayoutProps } from '~/layouts/AppLayout'
import { SideNavLayout } from '~/layouts/SideNavLayout'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import { Eyebrow } from '../components/Eyebrow'
import { LiveStatus } from '../components/tipping/LiveStatus'
import { LiveTiers } from '../components/tipping/LiveTiers'
import { useLiveTips } from '../components/tipping/useLiveTips'
import { GAS_FEES_PATH } from '../paths'
import { OverpaySection } from './components/OverpaySection'
import { MAX_TXS } from './limits'

const TITLE = 'How much did I overpay?'

interface Props extends AppLayoutProps {
  walletIcons: Record<GasFeesWallet, string>
}

export function OverpayPage({ walletIcons, ...props }: Props) {
  return (
    <AppLayout {...props}>
      <SideNavLayout>
        <MainPageHeader>{TITLE}</MainPageHeader>
        {/* On phones the cards run edge to edge, split by a line */}
        <div className="flex flex-col md:gap-4 [&_.primary-card]:max-md:border-divider [&_.primary-card]:max-md:border-b">
          <PrimaryCard>
            <div className="flex flex-col gap-4">
              <Breadcrumbs
                className="text-sm"
                items={[
                  { content: 'Gas fees', href: GAS_FEES_PATH },
                  { content: 'Overpay check' },
                ]}
              />
              {/* The page header is hidden below lg */}
              <h1 className="font-bold text-2xl leading-tight lg:hidden">
                {TITLE}
              </h1>
              <p>
                Paste an Ethereum address, ENS name or .gwei name to see what
                its latest transactions tipped above our estimated tip at the
                time: up to {MAX_TXS}, from the past year.
              </p>
              <OverpaySection />
            </div>
          </PrimaryCard>
          <TipNowCard walletIcons={walletIcons} />
        </div>
      </SideNavLayout>
    </AppLayout>
  )
}

/** What to tip from here on, after what was tipped */
function TipNowCard({
  walletIcons,
}: {
  walletIcons: Record<GasFeesWallet, string>
}) {
  const ref = useRef<HTMLDivElement>(null)
  const live = useLiveTips(ref)
  return (
    <PrimaryCard>
      <div ref={ref} className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Eyebrow>Our estimated tip right now{DOT_SEPARATOR}L1 only</Eyebrow>
          <LiveStatus live={live} />
        </div>
        <LiveTiers live={live} walletIcons={walletIcons} />
        <p className="text-sm">
          What a faster tip buys, what tips added up to over the year, and fees
          on Layer 2s: <CustomLink href={GAS_FEES_PATH}>Gas fees</CustomLink>.
        </p>
      </div>
    </PrimaryCard>
  )
}
