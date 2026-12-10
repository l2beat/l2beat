import { Fragment } from 'react'
import { CustomLink } from '~/components/link/CustomLink'
import { DOT_SEPARATOR } from '~/utils/dotSeparator'
import type { Source } from '../content/sources'

export function SourceLinks({ sources }: { sources: Source[] }) {
  if (sources.length === 0) {
    return null
  }
  return (
    <p className="text-paragraph-13 text-secondary">
      {sources.map((source, i) => (
        <Fragment key={source.href}>
          {i > 0 && DOT_SEPARATOR}
          <CustomLink href={source.href}>{source.label}</CustomLink>
        </Fragment>
      ))}
    </p>
  )
}
