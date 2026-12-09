import { assert } from '@l2beat/shared-pure'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import ReactDOM from 'react-dom/client'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useParams,
} from 'react-router'
import { DecoderApp } from './decoder/DecoderApp'
import { Layout } from './Layout'
import { MonitorApp } from './monitor/MonitorApp'
import { SimulatorApp } from './simulator/SimulatorApp'
import { BlockPage as UopsBlockPage } from './uops/BlockPage'
import { HomePage as UopsHomePage } from './uops/HomePage'
import { TransactionPage as UopsTransactionPage } from './uops/TransactionPage'

const queryClient = new QueryClient()

const root = document.getElementById('root')
assert(root !== null, 'Root element missing')

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<DecoderRedirect />} />
            <Route path="/decoder" element={<DecoderApp />} />
            <Route path="/decoder-3" element={<DecoderRedirect />} />
            <Route path="/decoder-new" element={<DecoderRedirect />} />
            <Route path="/simulator" element={<SimulatorApp />} />
            <Route path="/monitor" element={<MonitorApp />} />
            <Route path="/uops" element={<UopsHomePage />} />
            <Route
              path="/uops/stats"
              element={<Navigate to="/uops" replace />}
            />
            <Route path="/uops/:chainId" element={<UopsLatestRedirect />} />
            <Route
              path="/uops/:chainId/block/:blockNumber"
              element={<UopsBlockPage />}
            />
            <Route
              path="/uops/:chainId/tx/:hash"
              element={<UopsTransactionPage />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
)

function UopsLatestRedirect() {
  const { chainId } = useParams()
  return <Navigate to={`/uops/${chainId}/block/latest`} replace />
}

function DecoderRedirect() {
  const location = useLocation()
  return <Navigate to={`/decoder${location.search}${location.hash}`} replace />
}
