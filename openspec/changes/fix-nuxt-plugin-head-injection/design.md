## Context

`vue-recaptcha/nuxt` installs one of two runtime plugins, standard or enterprise. Both call `unheadScriptLoader` once at startup and also register it as the Vue plugin's script loader. The `vue-recaptcha/unhead` entry exports the same loader for apps that set up `@unhead/vue` themselves. `tsdown` already leaves `#imports` unbundled, and the Nuxt module already transpiles the package.

The library lists `@unhead/vue` 2.1.17 as a dev dependency while Nuxt 4.7.1 uses 3.5.5; the built documentation site contains both.

## Goals / Non-Goals

**Goals:**

- A Nuxt app using either plugin starts in the browser without errors in a production build.
- A client startup failure in a built Nuxt app fails CI.

**Non-Goals:**

- Changing the behavior or dependency declarations of the `vue-recaptcha/unhead` entry, including its `@unhead/vue` version.
- Changing `createHeadRecaptcha` or the non-Nuxt plugin setup.
- Running a second production build of the playground for the enterprise plugin.
- Rejected: creating the head instance from the plugin before calling `@unhead/vue`, because it depends on Nuxt internals.

## Decisions

### Add the script through Nuxt's useHead

A Nuxt-only loader, built with `defineScriptLoader`, calls `useHead` from `#imports`. Nuxt's function creates the head instance when none exists, and it always matches the app's `@unhead/vue` version. Alternative: move the plugin later with plugin ordering options; rejected because the failure would still depend on another caller creating the instance first. Measured with a temporary edit that was reverted: with `useHead` from `#imports`, production builds of the playground (standard and enterprise) and the documentation site started without `NUXT_E1005`.

### Share one head tag definition

The link and script tag object moves to a pure function in `script-manager/head-input.ts` that imports nothing from `@unhead/vue` or Nuxt. Both `unheadScriptLoader` and the Nuxt loader use it, so the tags cannot drift and the Nuxt plugins do not pull in `@unhead/vue`.

### Test the plugins two ways

A Playwright test against a production build of `packages/playground-nuxt` covers the standard plugin, because the failure appears only in a built client. A Vitest test with a stubbed `#imports` covers both plugins, including enterprise, without a second build.

## Implementation Contract

- Behavior: a production build of a Nuxt app using `vue-recaptcha/nuxt` renders its page, logs no `NUXT_E1005`, raises no page error, and adds exactly one `api.js` script tag with the same URL, `async`, `defer`, and `nonce` attributes as before.
- Interface: the Nuxt loader has the type `NormalizedScriptLoaderFactory`. Both plugins register it as `scriptLoader` and call it once at startup. No public export is added or removed.
- Failure modes: none added.
- Acceptance: the Nuxt Playwright test and the plugin unit test pass; `pnpm exec moon run :test-unit` and `pnpm exec moon run vue-recaptcha:test-e2e` pass; the generated documentation site renders under `/vue-recaptcha/` with no console errors.
- In scope: the two Nuxt plugins, the shared tag function, the two tests, and their configuration. Out of scope: the Non-Goals above.

## Risks / Trade-offs

- [The new test passes for the wrong reason] → The unchanged playground was measured to show the reported 500 page, so the test is run before the fix and must fail. The `api.js` script tag is present in server-rendered HTML even when startup fails, so the script count alone does not detect the failure.
- [The Playwright tests reach Google's reCAPTCHA service] → The new test asserts only on page errors, console output, rendered content, and the script tag.
- [A production build slows the end-to-end run] → Accepted; the duration is unmeasured and the run log shows it.
