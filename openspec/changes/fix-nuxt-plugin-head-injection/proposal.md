## Problem

A production build of a Nuxt 4.7.1 app using `vue-recaptcha/nuxt` can fail during client startup. The documentation site at https://dansnow.github.io/vue-recaptcha/ shows Nuxt's 500 page, and the console logs `NUXT_E1005` followed by a hydration mismatch. The server-rendered HTML is correct.

Reproduce: generate the documentation site, serve the output under `/vue-recaptcha/`, and open it in a browser. The underlying error is `useHead() was called without provide context`.

Reproduced on the documentation site and on a production build of `packages/playground-nuxt`. The enterprise plugin makes the same call; its failing state has not been measured.

## Root Cause

Both Nuxt plugins add the reCAPTCHA script tag through `unheadScriptLoader`, which imports `useHead` from `@unhead/vue`. That function only reads an existing head instance from Vue's injection context. In the built client, Nuxt 4.7.1 creates the head instance lazily, on the first call to Nuxt's own `useHead`. When the vue-recaptcha plugin runs before any such call, no instance exists and the plugin throws.

Evidence: in a copy of the built bundle, creating Nuxt's head instance immediately before the plugin's call removed both console errors and the page rendered.

## Proposed Solution

The Nuxt plugins stop using the `@unhead/vue` import and add the script tag through Nuxt's `useHead` from `#imports`, which creates the head instance when none exists. This removes the Root Cause at the call site. The script and preconnect tag definitions move to a shared module so the Nuxt path and the `vue-recaptcha/unhead` path stay identical. Browser tests against a built Nuxt app are added so that a client startup failure is caught in CI.

## Non-Goals

See design.md.

## Success Criteria

- A browser test against a production build of `packages/playground-nuxt` fails before the fix and passes after it: no page errors, no `NUXT_E1005`, and exactly one reCAPTCHA `api.js` script tag.
- A unit test shows both Nuxt plugins call the `useHead` provided by `#imports`.
- The generated documentation site, served under `/vue-recaptcha/`, renders its home page with no console errors.
- The existing unit tests and Playwright tests still pass.

## Impact

- Affected specs: nuxt-integration
- Affected code:
  - Modified: packages/vue-recaptcha/src/nuxt-plugin.ts, packages/vue-recaptcha/src/nuxt-enterprise-plugin.ts, packages/vue-recaptcha/src/script-manager/unhead.ts, packages/vue-recaptcha/playwright.config.ts, packages/vue-recaptcha/vite.config.mts
  - New: packages/vue-recaptcha/src/script-manager/head-input.ts, packages/vue-recaptcha/src/script-manager/nuxt.ts, packages/vue-recaptcha/src/__tests__/nuxt-plugin.spec.ts, packages/vue-recaptcha/playwright/nuxt.spec.ts
  - Removed: none
