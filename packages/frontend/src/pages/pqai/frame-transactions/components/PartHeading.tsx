/** Opens one of the guide's parts, above its sections. */
export function PartHeading({
  label,
  description,
}: {
  label: string
  description: string
}) {
  return (
    <div className="mt-12 border-divider border-t pt-6 md:mt-16">
      <span className="block font-semibold text-brand-deep text-label-value-13 uppercase">
        {label}
      </span>
      <p className="mt-1 text-paragraph-15 text-secondary">{description}</p>
    </div>
  )
}
