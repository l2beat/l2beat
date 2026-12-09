import { createContext, Fragment, type ReactNode, useContext } from 'react'
import { CustomLink } from '~/components/link/CustomLink'
import { INTERNAL_PROJECT_LINKS } from '../content/projectLinks'

const ProjectIconsContext = createContext<Record<string, string>>({})

export function ProjectIconsProvider({
  icons,
  children,
}: {
  icons: Record<string, string>
  children: ReactNode
}) {
  return (
    <ProjectIconsContext.Provider value={icons}>
      {children}
    </ProjectIconsContext.Provider>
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

/**
 * Renders prose containing Markdown links, bold, and inline code.
 * Internal ETHBEAT project links render with their project logo;
 * external links and non-project links render as plain links.
 */
export function InlineProse({ text }: { text: string }) {
  const icons = useContext(ProjectIconsContext)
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
        const iconUrl = project
          ? (icons[project.href] ?? project.iconPath)
          : undefined
        if (iconUrl) {
          return (
            <CustomLink
              key={i}
              href={token.href}
              underline={false}
              className="inline whitespace-nowrap"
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
            </CustomLink>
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
