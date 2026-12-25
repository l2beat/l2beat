import { createContext, useContext, useLayoutEffect } from 'react'
import { linkVariants } from '~/components/link/CustomLink'
import { refetchMissingJs } from '~/utils/refetchMissingJs'

/** Set by `ChartContainer`, which shows its loader while this is true. */
export const SetDrawingPendingContext = createContext<
  (isPending: boolean) => void
>(() => {})

/** Stands in for a chart until the code that draws it is in. */
export function ChartDrawingPending({ failed }: { failed: boolean }) {
  return failed ? <DrawingFailed /> : <DrawingLoader />
}

// A layout effect, so the loader goes in the frame the chart appears in.
function DrawingLoader() {
  const setPending = useContext(SetDrawingPendingContext)
  useLayoutEffect(() => {
    setPending(true)
    return () => setPending(false)
  }, [setPending])
  return null
}

function DrawingFailed() {
  return (
    <div
      role="status"
      className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-center text-sm"
    >
      Couldn't load the chart.
      <button type="button" className={linkVariants()} onClick={reloadPage}>
        Reload the page
      </button>
    </div>
  )
}

async function reloadPage() {
  await refetchMissingJs()
  window.location.reload()
}
