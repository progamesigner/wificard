# Wi-Fi Card

https://wificard.0x148.com

Print a simple card with Wi-Fi details. Tape it to fridge, keep it in wallet, or display it in store, etc.

## Development

Once you've installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

## Deploying to Cloudflare

The app runs on Cloudflare Workers, built by `@sveltejs/adapter-cloudflare`. The Worker renders each page, so `?lang=` sets `<html lang>` and the page text on the server. `worker/cloudflare.config.ts` holds the Worker settings. The adapter still requires Wrangler as a peer dependency. The cf CLI packages the generated Worker and client files for deployment.

```sh
npm run build:worker
cd worker && npx cf dev
```

GitHub Actions runs Svelte and TypeScript checks, lint, unit tests, Chromium end-to-end tests and the build on pull requests, merge groups and branch pushes through `.github/workflows/checks.yaml`. Branch pushes run `.github/workflows/deploy.yaml`, which waits for those checks before deploying a preview. All branches, including `main`, build in `worker/` with `--mode preview` and upload a preview version on `workers.dev` under a branch alias. The run summary shows the preview URL. Dependabot pushes only build and test. Cloudflare credentials (`CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`) are available only to the deployment step. The app needs no runtime variables or secrets.

Push a `v*` tag that exactly matches the version in `package.json` (for example, `v1.2.3` for `1.2.3`). `.github/workflows/release.yaml` requires a successful `main` push run of `deploy.yaml` for that same commit, checks that the remote tag still points to it, then publishes a GitHub Release without repeating the checks. A SemVer prerelease such as `v1.2.3-rc.1` is marked as a prerelease and stops there. Only a stable release calls the production job in `deploy.yaml`, which builds with `cf build --mode production` and deploys to `wificard.0x148.com`. If deployment fails, rerun the release workflow for the same tag. It reuses the published release and verifies the tag again before deploying.

## Testing

```sh
npm run check      # Svelte and TypeScript checks
npm run lint       # Prettier and ESLint
npm run test:unit  # Vitest unit tests for framework-free modules
npm run test:e2e   # Playwright against a local production build (Chromium)
```

`npm run test:e2e:all` also runs Firefox and WebKit. Install browsers first with `npx playwright install`.

## Languages

The app supports English (`en`), Traditional Chinese (`zh-TW`) and Simplified Chinese (`zh-CN`). The locale is chosen from the `?lang=` query parameter, then the language saved from the header menu, then the browser languages, and finally English. Only the language preference is stored; Wi-Fi details never leave the page.

Messages live in `src/lib/i18n/messages/`. `en.ts` is the source dictionary; every other dictionary must have the same keys and parameter types (`satisfies Messages`), which `npm run check` and the unit tests enforce. To add a language:

1. Add the locale to `LOCALES` and its matching rules to `normalizeLocale` in `src/lib/i18n/locales.ts`.
2. Add a dictionary under `src/lib/i18n/messages/` and register it in `src/lib/i18n/translate.ts`.
3. Add the language's own name to `src/lib/components/LanguageSelect.svelte` and, if needed, CJK font fallbacks in `src/app.css`.
4. Extend the unit and end-to-end tests.

# Contributions

Special thanks to [wifi-card](https://github.com/bndw/wifi-card) for the idea inspiration.

# License

This project’s [original source code](https://github.com/progamesigner/wificard) is licensed under the [Mozilla Public License 2.0 (MPL-2.0)](LICENSE). Third-party software, fonts, game content, data and other assets remain subject to their own terms.

The [MIT license](LICENSE-MIT) remains in effect for [code previously distributed under it](https://github.com/progamesigner/wificard/tree/ad133f62193ec7a0b04772491a38a0556c8f5130).
