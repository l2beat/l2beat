import { useId, useMemo, useState } from 'react'
import { useIsHydrated } from '~/hooks/useIsHydrated'
import { cn } from '~/utils/cn'
import { useDeferredModule } from '~/utils/deferredModule'
import { useGlossaryContext } from './GlossaryContext'
import { GlossaryTooltipWrapper } from './GlossaryTooltipWrapper'
import { markdownRenderer } from './markdownRenderer'
import { useParentHeadingLevel } from './ParentHeadingLevelContext'

interface MarkdownProps {
  children: string
  inline?: boolean
  className?: string
  ignoreGlossary?: boolean
}

// React hydrates an element with this and leaves its server markup alone. One
// object, as React sets innerHTML whenever it is given a new one.
const KEEP_SERVER_MARKUP = { __html: '' }

export function Markdown(props: MarkdownProps) {
  const parentHeadingLevel = useParentHeadingLevel()
  const idPrefix = useId()
  const linkTerms = useGlossaryContext()
  const { children, inline, ignoreGlossary } = props

  const source = `${children}|${inline}|${ignoreGlossary}|${parentHeadingLevel}`
  const [hydratedSource, setHydratedSource] = useHydratedSource(source)
  const isServerMarkupCurrent = hydratedSource === source
  const { module, failed } = useDeferredModule(markdownRenderer, {
    enabled: !isServerMarkupCurrent,
  })
  if (hydratedSource !== undefined && !isServerMarkupCurrent && module) {
    // For good: the server's markup is gone once something replaces it.
    setHydratedSource(undefined)
  }
  const keepsServerMarkup = hydratedSource !== undefined

  // One object per text: a new one would make React rewrite innerHTML, which
  // would wipe the glossary tooltips on every render.
  const innerHtml = useMemo(() => {
    if (keepsServerMarkup) return KEEP_SERVER_MARKUP
    if (!module) return undefined
    // Markdown-it does not support pre-render hooks and token rerendering so
    // we have to the do linking of glossary terms here explicitly.
    const text = ignoreGlossary ? children : linkTerms(children)
    return {
      __html: module.renderMarkdown(text, {
        inline,
        idPrefix,
        parentHeadingLevel,
      }),
    }
  }, [
    keepsServerMarkup,
    module,
    children,
    inline,
    ignoreGlossary,
    linkTerms,
    idPrefix,
    parentHeadingLevel,
  ])

  const Comp = inline ? 'span' : 'div'
  const className = cn('mdc', props.className)
  if (!innerHtml) {
    // Unparsed text takes about the room it will need, and shows only if
    // there is nothing better to come.
    return (
      <Comp className={cn(className, !failed && 'invisible')}>{children}</Comp>
    )
  }
  return (
    <GlossaryTooltipWrapper html={innerHtml.__html}>
      <Comp
        className={className}
        suppressHydrationWarning
        dangerouslySetInnerHTML={innerHtml}
      />
    </GlossaryTooltipWrapper>
  )
}

/** What the markup on the page shows, if it was there before React was. */
function useHydratedSource(source: string) {
  const isHydrated = useIsHydrated()
  return useState(() =>
    typeof window === 'undefined' || isHydrated ? undefined : source,
  )
}
