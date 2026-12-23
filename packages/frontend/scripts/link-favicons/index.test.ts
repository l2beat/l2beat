import { expect } from 'earl'
import { readdirSync } from 'fs'
import path from 'path'
import linkFavicons from '~/utils/markdown/linkFavicons.json'
import { isVisibleOnDark } from './favicon'
import { getArticleHostnames } from './getArticleHostnames'

describe('link favicons', () => {
  it('are all listed, and nothing else is', () => {
    const files = readdirSync(path.join(process.cwd(), 'static/link-favicons'))
    expect(files.sort()).toEqual(linkFavicons)
  })

  describe(getArticleHostnames.name, () => {
    it('looks into articles that are not markdown files too', () => {
      const hostnames = getArticleHostnames()
      // a governance review, a monthly update and the privacy methodology
      expect(hostnames).toInclude('forum.hop.exchange')
      expect(hostnames).toInclude('messari.io')
      expect(hostnames).toInclude('www.torproject.org')
    })
  })

  // Why: on dark only its icon sets a link apart from the text around it.
  // How: judge drawings whose visibility is plain to see.
  describe(isVisibleOnDark.name, () => {
    const isVisible = (content: string) =>
      isVisibleOnDark(
        Buffer.from(
          `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64">${content}</svg>`,
        ),
        'image/svg+xml',
      )

    it('accepts light, coloured and tiled icons', () => {
      expect(isVisible('<circle cx="32" cy="32" r="30" fill="#fff"/>')).toEqual(
        true,
      )
      expect(isVisible('<circle cx="32" cy="32" r="30" fill="red"/>')).toEqual(
        true,
      )
      expect(
        isVisible(
          '<rect width="64" height="64" fill="#fff"/><circle cx="32" cy="32" r="30"/>',
        ),
      ).toEqual(true)
    })

    it('rejects dark shapes on nothing, and nothing at all', () => {
      expect(isVisible('<circle cx="32" cy="32" r="30"/>')).toEqual(false)
      expect(
        isVisible('<circle cx="32" cy="32" r="30" fill="#21325b"/>'),
      ).toEqual(false)
      expect(isVisible('')).toEqual(false)
    })
  })
})
