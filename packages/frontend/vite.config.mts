import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { defineConfig } from 'vite'
import { smallSharedChunks } from './smallSharedChunks.mts'
import {
  CLIENT_ASSETS_DIR,
  CLIENT_BASE_PATH,
  CLIENT_OUTPUT_DIR,
} from './src/paths.mts'

export default defineConfig(({ command }) => {
  const isBuild = command === 'build'

  return {
    base: isBuild ? CLIENT_BASE_PATH : '/',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '~': path.resolve(import.meta.dirname, './src'),
      },
    },
    build: {
      outDir: CLIENT_OUTPUT_DIR,
      assetsDir: CLIENT_ASSETS_DIR,
      emptyOutDir: true,
      // Read by PagePreloads to emit modulepreload tags per page.
      manifest: true,
      rolldownOptions: {
        output: {
          // A threshold of 20 kB of source cut a project page from 166 chunks
          // to 50, with 21 of them loaded before hydration. At 8 kB it has
          // 74, as code deferred past hydration shares pieces with the page
          codeSplitting: { groups: [smallSharedChunks(20_000)] },
        },
      },
    },
    ssr: {
      // Externalize all dependencies (including linked workspace packages)
      // so CommonJS workspace builds are loaded via Node require().
      external: true,
    },
  }
})
