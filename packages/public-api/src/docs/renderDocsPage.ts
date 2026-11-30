import path from 'node:path'

// Scalar's standalone bundle, the same file npm and jsDelivr publish for
// this version, kept in the repo and served from our own origin, so the
// docs do not depend on a CDN being up or serving the right file.
// To upgrade, replace the file and update the version and the hash in
// renderDocsPage.test.ts.
const SCALAR_VERSION = '1.78.1'
// The URL names the version, so browsers and Cloudflare may cache it forever
export const SCALAR_SCRIPT_PATH = `/docs/scalar-${SCALAR_VERSION}.js`
// src/docs in dev and build/docs in production are two levels below the package
export const SCALAR_SCRIPT_FILE = path.resolve(
  __dirname,
  `../../vendor/scalar-api-reference-${SCALAR_VERSION}.js`,
)

export interface DocsPageOptions {
  analyticsClientId?: string
}

export function renderDocsPage(options: DocsPageOptions): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>ETHBEAT API</title>
    <meta name="description" content="Reference for the ETHBEAT public API: projects, TVS, activity and interop data." />
    <link rel="icon" href="https://ethbeat.org/icon.svg" type="image/svg+xml" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap" />${
      options.analyticsClientId
        ? renderAnalytics(options.analyticsClientId)
        : ''
    }
    <style>${THEME_CSS}</style>
  </head>
  <body>
    <div id="app"></div>
    <script src="${SCALAR_SCRIPT_PATH}"></script>
    <script>
      Scalar.createApiReference('#app', {
        url: '/openapi',
        theme: 'none',
        withDefaultFonts: false,
        telemetry: false,
        agent: { disabled: true },
        mcp: { disabled: true },
        showDeveloperTools: 'never',
        hideClientButton: true,
        orderSchemaPropertiesBy: 'preserve',
      })
    </script>
  </body>
</html>
`
}

// The stub has to exist before op1.js runs, so that op1.js picks up the
// queued init call
function renderAnalytics(clientId: string): string {
  return `
    <script>
      window.op = window.op || function () { var n = []; return new Proxy(function () { arguments.length && n.push([].slice.call(arguments)) }, { get: function (t, r) { return "q" === r ? n : function () { n.push([r].concat([].slice.call(arguments))) } }, has: function (t, r) { return "q" === r } }) }();
      window.op('init', {
        clientId: ${toScriptLiteral(clientId)},
        trackScreenViews: true,
        trackOutgoingLinks: true,
        trackAttributes: true,
        apiUrl: 'https://opapi.ethbeat.org',
      });
    </script>
    <script src="https://analytics.ethbeat.org/op1.js" defer async></script>`
}

// JSON is valid JavaScript, and escaping "<" stops a value from closing
// the <script> element
function toScriptLiteral(value: string): string {
  return JSON.stringify(value).replaceAll('<', '\\u003c')
}

// The colours and font of ethbeat.org (packages/frontend/src/styles/globals.css):
// brand pink for the primary action and selection, link blue for links
const THEME_CSS = `
      :root {
        --scalar-font: 'Roboto', Arial, sans-serif;
        --scalar-font-code: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace;
        --scalar-radius: 4px;
        --scalar-radius-lg: 8px;
        --scalar-radius-xl: 8px;
      }
      body {
        margin: 0;
        font-family: var(--scalar-font);
        background: var(--scalar-background-1);
      }
      .light-mode {
        --scalar-color-1: #131215;
        --scalar-color-2: #5f6470;
        --scalar-color-3: #5f6470;
        --scalar-color-accent: #2a5bd8;
        --scalar-background-1: #ffffff;
        --scalar-background-2: #f5f6f8;
        --scalar-background-3: #e6e7ec;
        --scalar-background-accent: #2a5bd81a;
        --scalar-border-color: #ccd0da;
        --scalar-link-color: #2a5bd8;
        --scalar-link-color-hover: #2a5bd8;
        --scalar-button-1: #ff3776;
        --scalar-button-1-color: #ffffff;
        --scalar-button-1-hover: #e62f69;
        --scalar-color-green: #007408;
        --scalar-color-red: #d70000;
        --scalar-color-yellow: #8a6700;
        --scalar-color-blue: #2a5bd8;
        --scalar-color-orange: #b35c00;
        --scalar-color-purple: #7b3fc4;
      }
      .dark-mode {
        --scalar-color-1: #fafafa;
        --scalar-color-2: #abb1c1;
        --scalar-color-3: #abb1c1;
        --scalar-color-accent: #66b2ff;
        --scalar-background-1: #1b1e2a;
        --scalar-background-2: #232634;
        --scalar-background-3: #33384b;
        --scalar-background-accent: #66b2ff1f;
        --scalar-border-color: #3d4358;
        --scalar-link-color: #66b2ff;
        --scalar-link-color-hover: #66b2ff;
        --scalar-button-1: #ff3776;
        --scalar-button-1-color: #ffffff;
        --scalar-button-1-hover: #e62f69;
        --scalar-color-green: #12d660;
        --scalar-color-red: #ff3d3d;
        --scalar-color-yellow: #ffc107;
        --scalar-color-blue: #66b2ff;
        --scalar-color-orange: #f98a24;
        --scalar-color-purple: #ce66f4;
      }
      .light-mode .t-doc__sidebar, .dark-mode .t-doc__sidebar {
        --scalar-sidebar-background-1: var(--scalar-background-2);
        --scalar-sidebar-color-1: var(--scalar-color-1);
        --scalar-sidebar-color-2: var(--scalar-color-2);
        --scalar-sidebar-border-color: var(--scalar-border-color);
        --scalar-sidebar-item-hover-background: var(--scalar-background-3);
        --scalar-sidebar-item-hover-color: var(--scalar-color-1);
        --scalar-sidebar-item-active-background: #ff37761f;
        --scalar-sidebar-color-active: var(--scalar-color-1);
        --scalar-sidebar-search-background: var(--scalar-background-1);
        --scalar-sidebar-search-border-color: var(--scalar-border-color);
        --scalar-sidebar-search-color: var(--scalar-color-2);
      }
`
