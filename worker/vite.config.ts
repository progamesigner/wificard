import { cloudflare } from '@cloudflare/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  publicDir: '../.svelte-kit/cloudflare/client',
  plugins: [cloudflare()],
})
