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
          // 9.5 kB keeps the unified L2 page at 50 chunks. At 10 kB,
          // unrelated pages like L2 activity pick up another 3 kB gzipped.
          codeSplitting: { groups: [smallSharedChunks(9_500)] },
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
