import type { CropSentiment } from './crops'

// The one place a sentiment becomes a colour, so the garden badge, the
// legend and the project page cannot drift apart.

/** The plant itself, via `currentColor`. */
export const CROP_PLANT_COLOR: Record<CropSentiment, string> = {
  good: 'text-crop-good',
  warning: 'text-crop-warning',
  bad: 'text-crop-bad',
  neutral: 'text-crop-neutral',
}

/** The same hue adjusted to read as text. */
export const CROP_INK: Record<CropSentiment, string> = {
  good: 'text-crop-good-ink',
  warning: 'text-crop-warning-ink',
  bad: 'text-crop-bad-ink',
  neutral: 'text-secondary',
}

/** A heading names the crop, so a neutral verdict must not mute it like body ink. */
export const CROP_TITLE: Record<CropSentiment, string> = {
  ...CROP_INK,
  neutral: 'text-primary',
}

/** The verdict tally swatches. */
export const CROP_SWATCH: Record<CropSentiment, string> = {
  good: 'bg-crop-good',
  warning: 'bg-crop-warning',
  bad: 'bg-crop-bad',
  neutral: 'bg-crop-neutral/60',
}
