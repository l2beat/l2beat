/**
 * Opens a section of a post-quantum article: the heading, then its lead paragraph in the
 * article's body type.
 */
export function ArticleSectionHeading({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div className="mb-5 md:mb-6">
      <h2 className="text-balance font-semibold text-heading-24 md:text-heading-28">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-pretty text-paragraph-16 md:text-paragraph-18">
          {description}
        </p>
      )}
    </div>
  )
}
