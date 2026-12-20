import { bindings, defineConfig } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'wificard',
    entrypoint: '../.svelte-kit/cloudflare/worker/index.js',
    compatibilityDate: '2026-10-16',
    compatibilityFlags: ['nodejs_als'],
    workersDev: false,
    previewUrls: true,
    domains: [{ hostname: 'wificard.0x148.com', production: true, previews: false }],
    env: {
      ASSETS: bindings.assets(),
    },
  },
})
