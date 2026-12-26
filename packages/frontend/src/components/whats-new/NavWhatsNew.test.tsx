import { runInNewContext } from 'node:vm'
import { expect } from 'earl'
import { renderToString } from 'react-dom/server'
import { NavWhatsNew } from './NavWhatsNew'
import { type WhatsNewItem, WhatsNewItemProvider } from './WhatsNewItemContext'

const ITEM: WhatsNewItem = {
  id: 'changelog-new',
  title: 'New thing',
  description: undefined,
  href: '/new-thing',
  imageSrc: '/new-thing.png',
  imageAlt: 'A new thing',
}
const STORAGE_KEY = 'whats-new-changelog-new'

/**
 * The server renders the card for every visitor, so the page's largest image
 * does not wait for React. Its inline script then has to do React's job until
 * React takes over. These tests render the real server markup and run the
 * script found in it against a stand-in for the few DOM APIs it uses.
 */
describe(NavWhatsNew.name, () => {
  it('is in the server markup, with a lazy image', () => {
    const html = render(ITEM)

    expect(html).toInclude('New thing')
    // Eager would make React preload it, on phones and for a seen item too.
    expect(html).toMatchRegex(/<img[^>]*loading="lazy"/)
  })

  it('renders nothing without an item', () => {
    expect(render(undefined)).toEqual('')
  })

  it('hides only an item that was seen', () => {
    expect(runScript({ [STORAGE_KEY]: 'true' }).card.hidden).toEqual(true)
    expect(runScript({ [STORAGE_KEY]: 'false' }).card.hidden).toEqual(false)
    expect(
      runScript({ 'whats-new-changelog-old': 'true' }).card.hidden,
    ).toEqual(false)
  })

  it('shows the item, and keeps it on a dismissal, when storage is blocked', () => {
    const page = runScript(undefined)
    expect(page.card.hidden).toEqual(false)

    page.click('BUTTON')

    expect(page.card.hidden).toEqual(false)
  })

  for (const [tagName, action] of [
    ['A', 'open'],
    ['BUTTON', 'close'],
  ] as const) {
    it(`stores and tracks "${action}" clicked before React takes over`, () => {
      const page = runScript({})

      page.click(tagName)

      expect(page.card.hidden).toEqual(true)
      expect(page.stored).toEqual({ [STORAGE_KEY]: 'true' })
      expect(page.tracked).toEqual([
        ['track', 'whatsNewClicked', { device: 'desktop', action }],
      ])
    })
  }

  it('ignores a click beside the link and the button', () => {
    const page = runScript({})

    page.click(null)

    expect(page.card.hidden).toEqual(false)
    expect(page.stored).toEqual({})
    expect(page.tracked).toEqual([])
  })

  it('leaves clicks to React once it is ready', () => {
    const page = runScript({})

    page.script.dataset.reactReady = ''
    page.click('BUTTON')

    expect(page.stored).toEqual({})
    expect(page.tracked).toEqual([])
  })
})

function render(item: WhatsNewItem | undefined) {
  return renderToString(
    <WhatsNewItemProvider item={item}>
      <NavWhatsNew onNavigate={() => {}} />
    </WhatsNewItemProvider>,
  )
}

/** `stored` is what localStorage holds; undefined blocks it. */
function runScript(stored: Record<string, string> | undefined) {
  const source = render(ITEM).split('<script>')[1]?.split('</script>')[0]
  if (!source) throw new Error('The card has no inline script')

  let onClick: ((event: unknown) => void) | undefined
  const card = {
    hidden: false,
    addEventListener: (_: string, listener: typeof onClick) => {
      onClick = listener
    },
  }
  const script = {
    parentElement: card,
    dataset: {} as Record<string, string>,
  }
  const tracked: unknown[] = []
  const access = () => {
    if (!stored) throw new Error('Storage is blocked')
    return stored
  }
  runInNewContext(source, {
    document: { currentScript: script },
    window: { op: (...args: unknown[]) => tracked.push(structuredClone(args)) },
    localStorage: {
      getItem: (key: string) => access()[key] ?? null,
      setItem: (key: string, value: string) => {
        access()[key] = value
      },
    },
  })

  return {
    card,
    script,
    stored,
    tracked,
    /** null for a click beside the link and the button. */
    click: (tagName: string | null) =>
      onClick?.({ target: { closest: () => tagName && { tagName } } }),
  }
}
