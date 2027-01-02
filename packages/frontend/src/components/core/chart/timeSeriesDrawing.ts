import { deferModule } from '~/utils/deferredModule'

// Charts are drawn only after hydration, so the page does not wait for the
// drawing library. Where none shows, it leaves the network to what does.
export const timeSeriesDrawing = deferModule(
  () => import('./TimeSeriesChartDrawing'),
  {
    start: () =>
      document.querySelector('[data-chart-container]') ? 'first' : 'last',
  },
)
