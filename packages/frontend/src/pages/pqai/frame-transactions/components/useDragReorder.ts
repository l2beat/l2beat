import { type PointerEvent, useEffect, useRef, useState } from 'react'

// How close to the viewport's top or bottom edge, in px, dragging scrolls the
// page, and how fast at the very edge, in px per frame
const SCROLL_EDGE = 56
const SCROLL_SPEED = 14

export interface DragState {
  id: number
  /** Where the row lands, as its index after the move. */
  to: number
  /** The drop line's offset from the list's top, unless it lands in place. */
  line?: number
}

/**
 * Reorders a list by dragging a row's handle with a mouse, pen or finger. The
 * dragged row follows the pointer and a line marks where it lands; the list
 * itself stays put until the drop, so nothing shifts under the pointer. Near
 * the viewport's edge the page scrolls, and Escape cancels.
 *
 * The list element is the rows' offset parent, so it must be positioned.
 */
export function useDragReorder(
  ids: number[],
  onMove: (from: number, to: number) => void,
) {
  const listRef = useRef<HTMLDivElement>(null)
  const rowEls = useRef(new Map<number, HTMLElement>())
  const [drag, setDrag] = useState<DragState>()
  const stop = useRef<() => void>(undefined)
  const latestOnMove = useRef(onMove)
  latestOnMove.current = onMove

  useEffect(() => () => stop.current?.(), [])

  const rowRef = (id: number) => (el: HTMLElement | null) => {
    if (!el) return
    rowEls.current.set(id, el)
    return () => {
      if (rowEls.current.get(id) === el) rowEls.current.delete(id)
    }
  }

  const handleProps = (id: number) => ({
    onPointerDown: (e: PointerEvent<HTMLElement>) => {
      const list = listRef.current
      const el = rowEls.current.get(id)
      if (!e.isPrimary || e.button !== 0 || !list || !el || stop.current) {
        return
      }
      // No text selection, and no native drag of the handle
      e.preventDefault()

      const order = [...ids]
      const from = order.indexOf(id)
      const others = order.filter((other) => other !== id)
      const box = (other: number) => {
        const row = rowEls.current.get(other)
        // offsetTop ignores transforms, so these are layout positions
        return row
          ? { top: row.offsetTop, bottom: row.offsetTop + row.offsetHeight }
          : undefined
      }
      const listTop = () => list.getBoundingClientRect().top
      const startY = e.clientY - listTop()
      let clientY = e.clientY
      let to = from

      const update = () => {
        const dy = clientY - listTop() - startY
        el.style.transform = `translateY(${dy}px)`
        const center = el.offsetTop + el.offsetHeight / 2 + dy
        to = others.filter((other) => {
          const b = box(other)
          return b !== undefined && (b.top + b.bottom) / 2 < center
        }).length
        // Half the 6px gap between rows
        const before = to < from ? box(others[to] ?? -1) : undefined
        const after = to > from ? box(others[to - 1] ?? -1) : undefined
        const line = before
          ? before.top - 3
          : after
            ? after.bottom + 3
            : undefined
        setDrag((prev) =>
          prev?.to === to && prev.line === line ? prev : { id, to, line },
        )
      }

      let frame = 0
      const autoScroll = () => {
        // How far into the top (negative) or bottom (positive) edge zone
        const into =
          clientY < SCROLL_EDGE
            ? clientY - SCROLL_EDGE
            : Math.max(0, clientY - (window.innerHeight - SCROLL_EDGE))
        if (into !== 0) {
          const share = Math.min(1, Math.abs(into) / SCROLL_EDGE)
          const speed = Math.max(1, Math.round(share * SCROLL_SPEED))
          // The scroll event that follows moves the row with the page
          window.scrollBy(0, Math.sign(into) * speed)
        }
        frame = requestAnimationFrame(autoScroll)
      }

      const onPointerMove = (event: globalThis.PointerEvent) => {
        if (event.pointerId !== e.pointerId) return
        clientY = event.clientY
        update()
      }
      const onPointerUp = (event: globalThis.PointerEvent) => {
        if (event.pointerId === e.pointerId) finish(true)
      }
      const onPointerCancel = (event: globalThis.PointerEvent) => {
        if (event.pointerId === e.pointerId) finish(false)
      }
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') finish(false)
      }

      const body = document.body.style
      const saved = { cursor: body.cursor, userSelect: body.userSelect }
      body.cursor = 'grabbing'
      body.userSelect = 'none'

      const cleanup = () => {
        window.removeEventListener('pointermove', onPointerMove)
        window.removeEventListener('pointerup', onPointerUp)
        window.removeEventListener('pointercancel', onPointerCancel)
        window.removeEventListener('keydown', onKeyDown)
        window.removeEventListener('scroll', update)
        cancelAnimationFrame(frame)
        el.style.transform = ''
        body.cursor = saved.cursor
        body.userSelect = saved.userSelect
        stop.current = undefined
      }
      const finish = (commit: boolean) => {
        cleanup()
        setDrag(undefined)
        if (commit && to !== from) latestOnMove.current(from, to)
      }

      window.addEventListener('pointermove', onPointerMove)
      window.addEventListener('pointerup', onPointerUp)
      window.addEventListener('pointercancel', onPointerCancel)
      window.addEventListener('keydown', onKeyDown)
      window.addEventListener('scroll', update, { passive: true })
      stop.current = cleanup
      frame = requestAnimationFrame(autoScroll)
      update()
    },
  })

  return { listRef, rowRef, handleProps, drag }
}
