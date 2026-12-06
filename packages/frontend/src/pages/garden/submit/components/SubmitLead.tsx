import { CustomLink } from '~/components/link/CustomLink'
import { CROPS_CRITERIA_PATH } from '../../paths'

export function SubmitLead() {
  return (
    <p className="text-pretty text-paragraph-15 text-secondary max-md:mt-3 max-md:px-4 md:text-paragraph-16 lg:pl-2">
      We review protocols against the four CROPS properties: censorship
      resistance, open source, privacy and security.{' '}
      <CustomLink href={CROPS_CRITERIA_PATH}>Read the criteria</CustomLink>.
    </p>
  )
}
