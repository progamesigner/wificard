<script lang="ts">
  import { getI18n } from '$lib/i18n/context'

  type Entry = {
    name: string
    version?: string
    identifier: string
    text: string
    repository: string
  }
  const { t } = getI18n()
  let entries: Entry[] | undefined
  let failed = false
  let loading = false
  async function load() {
    if (entries || loading || failed) return
    loading = true
    try {
      const response = await fetch('/licenses/packages.json')
      if (!response.ok) throw new Error('Licenses unavailable')
      entries = await response.json()
    } catch {
      failed = true
    } finally {
      loading = false
    }
  }
</script>

<details
  class="text-left"
  on:toggle={event => {
    if (event.currentTarget.open) void load()
  }}
>
  <summary class="mx-auto min-h-11 w-fit cursor-pointer text-blue-600">{$t('app.licenses')}</summary
  >
  {#if loading}<p>{$t('licenses.loading')}</p>{/if}
  {#if failed}
    <p aria-live="polite">{$t('licenses.error')}</p>
  {/if}
  {#if entries}
    <ul class="mb-4 space-y-3">
      {#each entries as entry (`${entry.name}@${entry.version}`)}
        <li class="relative rounded-md border border-slate-300 bg-white p-4">
          <details>
            <summary
              class="license-summary relative flex min-h-6 cursor-pointer flex-wrap items-baseline gap-1.5 pr-19 pl-3.5"
            >
              <span lang="en" class="min-w-0 font-medium">{entry.name}</span>
              <span class="inline-flex items-baseline gap-1.5 whitespace-nowrap">
                {#if entry.version}<span class="text-sm">{entry.version}</span>{/if}
                <span class="rounded-full border border-slate-300 px-2 py-0.5 text-xs"
                  >{entry.identifier}</span
                >
              </span>
            </summary>
            <pre
              lang="en"
              class="mt-4 font-sans text-sm leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap">{entry.text}</pre>
          </details>
          <a
            class="absolute top-4 right-4 text-blue-600"
            href={entry.repository}
            target="_blank"
            rel="external noreferrer">GitHub ↗</a
          >
        </li>
      {/each}
    </ul>
  {/if}
</details>

<style>
  .license-summary::before {
    position: absolute;
    top: 0;
    left: 0;
    content: '▸';
  }
  .license-summary::-webkit-details-marker {
    display: none;
  }
  details[open] > .license-summary::before {
    content: '▾';
  }
</style>
