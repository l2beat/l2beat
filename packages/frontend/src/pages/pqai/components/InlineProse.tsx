import { createContext, Fragment, type ReactNode, useContext } from 'react'
import { HorizontalSeparator } from '~/components/core/HorizontalSeparator'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '~/components/core/tooltip/Tooltip'
import { TooltipFootnote } from '~/components/core/tooltip/TooltipParts'
import { CustomLink, linkVariants } from '~/components/link/CustomLink'
import {
  INTERNAL_PROJECT_LINKS,
  type InternalProjectPreview,
} from '../content/projectLinks'

const ProjectPreviewsContext = createContext<
  Record<string, InternalProjectPreview>
>({})

export function ProjectPreviewsProvider({
  previews,
  children,
}: {
  previews: Record<string, InternalProjectPreview>
  children: ReactNode
}) {
  return (
    <ProjectPreviewsContext.Provider value={previews}>
      {children}
    </ProjectPreviewsContext.Provider>
  )
}

type Token =
  | { type: 'text'; value: string }
  | { type: 'link'; label: string; href: string }
  | { type: 'bold'; value: string }
  | { type: 'code'; value: string }

const INLINE_TOKEN_RE = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g

export function parseInlineProse(text: string): Token[] {
  const tokens: Token[] = []
  let lastIndex = 0
  for (const match of text.matchAll(INLINE_TOKEN_RE)) {
    const index = match.index ?? 0
    if (index > lastIndex) {
      tokens.push({ type: 'text', value: text.slice(lastIndex, index) })
    }
    if (match[1] !== undefined && match[2] !== undefined) {
      tokens.push({ type: 'link', label: match[1], href: match[2] })
    } else if (match[3] !== undefined) {
      tokens.push({ type: 'bold', value: match[3] })
    } else if (match[4] !== undefined) {
      tokens.push({ type: 'code', value: match[4] })
    }
    lastIndex = index + match[0].length
  }
  if (lastIndex < text.length) {
    tokens.push({ type: 'text', value: text.slice(lastIndex) })
  }
  return tokens
}

function ProjectPreviewCard({ preview }: { preview: InternalProjectPreview }) {
  return (
    <div className="w-[300px] max-w-[calc(100vw-48px)]">
      <div className="flex items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2">
          <img
            src={preview.iconUrl}
            alt=""
            width={20}
            height={20}
            aria-hidden="true"
            className="size-5 shrink-0 rounded-full"
          />
          <span className="truncate font-semibold text-label-value-15 text-primary">
            {preview.name}
          </span>
        </span>
        <span className="shrink-0 font-semibold text-brand-deep text-subtitle-12 uppercase">
          {preview.section}
        </span>
      </div>
      <HorizontalSeparator className="my-2" />
      {preview.description && (
        <p className="text-paragraph-13 text-primary">{preview.description}</p>
      )}
      {preview.meta && preview.meta.length > 0 && (
        <dl className="mt-2 space-y-1">
          {preview.meta.map((row) => (
            <div
              key={row.label}
              className="flex items-baseline justify-between gap-3 text-label-value-12 text-primary"
            >
              <dt className="shrink-0 font-semibold">{row.label}</dt>
              <dd className="text-right font-normal">{row.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <TooltipFootnote className="mt-2">
        Click to view on ETHBEAT
      </TooltipFootnote>
    </div>
  )
}

/**
 * Renders prose containing Markdown links, bold, and inline code.
 * Internal ETHBEAT project links render with their project logo and a hover
 * preview card; external links and non-project links render as plain links.
 */
export function InlineProse({ text }: { text: string }) {
  const previews = useContext(ProjectPreviewsContext)
  const tokens = parseInlineProse(text)

  return (
    <>
      {tokens.map((token, i) => {
        if (token.type === 'text') {
          return <Fragment key={i}>{token.value}</Fragment>
        }
        if (token.type === 'bold') {
          return (
            <strong key={i} className="font-semibold">
              {token.value}
            </strong>
          )
        }
        if (token.type === 'code') {
          return (
            <code
              key={i}
              className="rounded bg-surface-secondary px-1 py-0.5 font-mono text-[0.875em]"
            >
              {token.value}
            </code>
          )
        }
        const project = INTERNAL_PROJECT_LINKS[token.href]
        const preview = project ? previews[project.href] : undefined
        const iconUrl = preview?.iconUrl ?? project?.iconPath
        if (iconUrl) {
          const link = (
            <a
              href={token.href}
              className={linkVariants({
                underline: false,
                className: 'inline whitespace-nowrap',
              })}
            >
              <img
                src={iconUrl}
                alt=""
                width={16}
                height={16}
                aria-hidden="true"
                className="mr-1 inline-block size-[1.05em] shrink-0 rounded-full align-[-0.18em]"
              />
              <span className="underline">{token.label}</span>
            </a>
          )
          if (!preview) {
            return <Fragment key={i}>{link}</Fragment>
          }
          return (
            <Tooltip key={i} delayDuration={150}>
              <TooltipTrigger asChild disabledOnTouch>
                {link}
              </TooltipTrigger>
              <TooltipContent side="top" align="start">
                <ProjectPreviewCard preview={preview} />
              </TooltipContent>
            </Tooltip>
          )
        }
        return (
          <CustomLink key={i} href={token.href}>
            {token.label}
          </CustomLink>
        )
      })}
    </>
  )
}
