import { assert } from '@l2beat/shared-pure'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React, { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router'
import { DecoderApp } from './decoder/DecoderApp'
import { Layout } from './Layout'
import { MonitorApp } from './monitor/MonitorApp'
import { SimulatorApp } from './simulator/SimulatorApp'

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
            <Route path="/uops/*" element={<UopsRedirect />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
)

function DecoderRedirect() {
  const location = useLocation()
  return <Navigate to={`/decoder${location.search}${location.hash}`} replace />
}

/** /uops was the UOPS explorer, so links to it land on the activity page */
function UopsRedirect() {
  useEffect(() => {
    window.location.replace('https://ethbeat.org/layer2s/activity')
  }, [])
  return null
}
