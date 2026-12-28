## 1. Failing tests

- [x] 1.1 A Playwright test in `packages/vue-recaptcha/playwright/nuxt.spec.ts` checks the requirement "Nuxt plugins start without client errors" against a production build of `packages/playground-nuxt` served on port 3457: no page error, no `NUXT_E1005`, the `Checkbox` heading is visible after startup, and exactly one `api.js` script tag exists. `playwright.config.ts` builds the library and playground, starts that server next to the existing port 3456 server, and sets an explicit `baseURL` for port 3456 so the existing tests keep their target. Verification: `pnpm exec moon run vue-recaptcha:test-e2e` shows the new test failing with the reported head error and the existing tests behaving as before.
- [x] 1.2 A Vitest test in `packages/vue-recaptcha/src/__tests__/nuxt-plugin.spec.ts` runs the standard and enterprise plugins with a stubbed `#imports` (alias in `vite.config.mts`) and asserts that each calls the stubbed `useHead` with the reCAPTCHA script tag, covering decision "Test the plugins two ways". Verification: `pnpm exec moon run vue-recaptcha:test-unit` shows the new test failing before the fix.

## 2. Fix

- [x] 2.1 [after: 1.1, 1.2] Apply "Share one head tag definition": a pure function returns the link and script tags, and `unheadScriptLoader` produces the same tags as before. Verification: content review comparing the tag object with the previous one, and `pnpm exec moon run vue-recaptcha:test-unit` shows no new failures outside the 1.2 test.
- [x] 2.2 [after: 2.1] Apply "Add the script through Nuxt's useHead": both Nuxt plugins use a Nuxt loader calling `useHead` from `#imports`, and no longer import `@unhead/vue` directly or indirectly. Verification: the tests from 1.1 and 1.2 pass, and the built `dist/nuxt-plugin.js` and `dist/nuxt-enterprise-plugin.js`, with the chunks they import, contain no `@unhead/vue` import.

## 3. Verification

- [x] 3.1 [after: 2.2] The documentation site, generated with `pnpm exec moon run docs:generate` and served under `/vue-recaptcha/`, renders its home page with no console errors. Verification: browser check of the served page, plus passing `pnpm exec moon run :test-unit` and `pnpm exec moon run vue-recaptcha:test-e2e`.
