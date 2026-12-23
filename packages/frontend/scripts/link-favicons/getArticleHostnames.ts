import { getCollection } from '~/content/getCollection'
import { getPrivacyMethodologySections } from '~/pages/privacy/methodology/getPrivacyMethodologySections'
import { createMarkdown } from '~/utils/markdown/createMarkdown'
import { getLinkHostname } from '~/utils/markdown/linkIcons'

/** Every site that the articles link to. */
export function getArticleHostnames(): string[] {
  const markdown = createMarkdown()
  const hostnames = getArticles()
    .flatMap((article) => markdown.parse(article, {}))
    .flatMap((token) => token.children ?? [])
    .filter((token) => token.type === 'link_open')
    .flatMap((token) => getLinkHostname(token.attrGet('href')) ?? [])
  return [...new Set(hostnames)].sort()
}

/** What each page passes to `<Article>`, which not only markdown files hold. */
function getArticles(): string[] {
  return [
    ...getCollection('governance-publications').map((entry) => entry.content),
    ...getCollection('other-publications').map((entry) => entry.content),
    ...getCollection('changelog').map((entry) => entry.content),
    ...getCollection('pages').map((entry) => entry.content),
    ...getCollection('monthly-updates')
      .flatMap((entry) => entry.data.updates)
      .flatMap((update) => update.news)
      .map((news) => news.content),
    ...Object.values(getPrivacyMethodologySections()),
  ]
}
