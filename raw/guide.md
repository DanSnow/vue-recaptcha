---
title: "Get started"
canonical_url: "https://dansnow.github.io/vue-recaptcha/guide"
---
# Get started

<warning>

From vue-recaptcha v2? v3 is a complete rewrite, please check out [migration guide](./guide/migration)

</warning>

Let's get started with vue-recaptcha.

# What is vue-recaptcha

vue-recaptcha is just a wrapper to provide an easier interface for [Google's reCAPTCHA](https://developers.google.com/recaptcha/)

vue-recaptcha is for:

- component that is easy to use
- composable to integrate into your own app

vue-recaptcha is not for:

- customize reCAPTCHA UI
- provide features that is not implemented by Google reCATPCHA, like change language on the fly

## Installation

<code-group>

```bash [yarn]
yarn add vue-recaptcha@next
```

```bash [npm]
npm install vue-recaptcha@next
```

```bash [pnpm]
pnpm add vue-recaptcha@next
```

</code-group>

## Setup vue-recaptcha plugin

<warning>

By default, vue-recaptcha use `@unhead/vue` to inject the reCAPTCHA script, if you are not using `@unhead/vue` or `@vueuse/head`, please check out [Usage without unhead](#usage-without-unhead)

</warning>

```ts
import { VueRecaptchaPlugin } from "vue-recaptcha";

const app = createApp(App);
app.use(VueRecaptchaPlugin, {
  v2SiteKey: "YOUR_V2_SITEKEY_HERE",
  v3SiteKey: "YOUR_V3_SITEKEY_HERE",
});
```

Please replace `YOUR_V2_SITEKEY_HERE` and `YOUR_V3_SITEKEY_HERE` with your keys. If you don't have one, please go to [here](https://www.google.com/recaptcha/admin) and apply one

Not both of the sitekey is required, if you only need reCAPTCHA v2, just provide the `v2SiteKey`

In this document, if you see <badge>

v2

</badge>

 which means you'll need to pass `v2SiteKey` and <badge>

v3

</badge>

 means you'll need `v3SiteKey`

<warning>

If you did't provide the corresponding site key, you'll get a runtime error

</warning>

## Provide reCAPTCHA script

To load the reCAPTCHA script, you will need to call `useRecaptchaProvider` in your `app.vue`

```vue
<script setup lang="ts">
import { useRecaptchaProvider } from "vue-recaptcha";

useRecaptchaProvider();
</script>

<template>
  <div id="app">
    <router-view />
  </div>
</template>
```

That's all, now you can start using vue-recaptcha. Please see [components](./components) for quick introduce for all of the components

[Go to component overview](./components)

## Usage without unhead

If you are not using `@unhead/vue` or `@vueuse/head`, you can simply import the plugin from `vue-recaptcha/head`

```ts
import { VueRecaptchaPlugin } from "vue-recaptcha/head";

const app = createApp(App);
app.use(VueRecaptchaPlugin, {
  v2SiteKey: "YOUR_V2_SITEKEY_HERE",
  v3SiteKey: "YOUR_V3_SITEKEY_HERE",
});
```

With this version, it will inject the reCAPTCHA script by simply creating a `script` tag in document `head`


## Sitemap

See the full [sitemap](https://dansnow.github.io/vue-recaptcha/sitemap.md) for all pages.
