import { readFileSync } from 'node:fs'
import { default as adapter } from '@sveltejs/adapter-cloudflare'
import { sveltekit } from '@sveltejs/kit/vite'
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

type License = {
  name: string
  version?: string
  identifier?: string
  text?: string
  repository?: string
}
const read = (path: string) => readFileSync(path, 'utf8')
const github = (repository: string | { url: string }) => {
  const url = (typeof repository === 'string' ? repository : repository.url)
    .replace(/^git\+/, '')
    .replace(/^git:\/\//, 'https://')
    .replace(/\.git$/, '')
  return url.startsWith('https://') ? url : `https://github.com/${url}`
}
const licenses: Plugin = {
  name: 'licenses',
  applyToEnvironment: environment => environment.name === 'client',
  configEnvironment(name) {
    if (name === 'client') return { build: { license: { fileName: 'licenses/packages.json' } } }
  },
  generateBundle: {
    order: 'post',
    handler(_options, bundle) {
      const asset = bundle['licenses/packages.json'] as { source: string }
      const packages = JSON.parse(read('package-lock.json')).packages
      const entries: License[] = JSON.parse(String(asset.source)).map((entry: License) => {
        const directory = Object.keys(packages).find(
          path =>
            path.endsWith(`node_modules/${entry.name}`) && packages[path].version === entry.version
        )
        const { repository } = JSON.parse(read(`${directory}/package.json`))
        return { ...entry, repository: github(repository) }
      })
      for (const name of ['tailwindcss']) {
        const { version, license, repository } = JSON.parse(
          read(`node_modules/${name}/package.json`)
        )
        entries.push({
          name,
          version,
          identifier: license,
          text: read(`node_modules/${name}/LICENSE`),
          repository: github(repository),
        })
      }
      entries.unshift(
        {
          name: 'Wi-Fi Card',
          version: JSON.parse(read('package.json')).version,
          identifier: 'MPL-2.0',
          text: read('LICENSE'),
          repository: 'https://github.com/progamesigner/wificard',
        },
        {
          name: 'Wi-Fi Card (legacy)',
          identifier: 'MIT',
          text: `Previously distributed under MIT: https://github.com/progamesigner/wificard/tree/ad133f62193ec7a0b04772491a38a0556c8f5130\n\n${read('LICENSE-MIT')}`,
          repository: 'https://github.com/progamesigner/wificard',
        }
      )
      const missing = entries.find(entry => !entry.text?.trim())
      if (missing) throw new Error(`Missing license text: ${missing.name}@${missing.version}`)
      asset.source = JSON.stringify(entries)
    },
  },
}

export default defineConfig({
  plugins: [
    tailwindcss(),
    licenses,
    sveltekit({
      adapter: adapter(),
      alias: { $lib: 'src/lib' },
      preprocess: vitePreprocess({ script: true }),
    }),
  ],
})
