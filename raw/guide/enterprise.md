---
title: "Enterprise reCAPTCHA Support"
canonical_url: "https://dansnow.github.io/vue-recaptcha/guide/enterprise"
---
# Enterprise reCAPTCHA Support

<warning>

Enterprise version support is experimental and may be changed in the future.

</warning>

Simply change your plugin import to the following:

```ts
import VueRecaptchaPlugin from "vue-recaptcha/enterprise";

const app = createApp(App);
app.use(VueRecaptchaPlugin);
```

## Usage without unhead

If you are not using `unhead` and want to use the enterprise version, you can use the following code:

```ts
import VueRecaptchaPlugin from "vue-recaptcha/enterprise-head";

const app = createApp(App);
app.use(VueRecaptchaPlugin);
```

## Nuxt

If you are using Nuxt, you can set the `recaptcha.enterprise` option to `true`:

```ts
defineNuxtConfig({
  modules: ["vue-recaptcha/nuxt"],
  runtimeConfig: {
    public: {
      recaptcha: {
        v2SiteKey: "YOUR_V2_SITEKEY_HERE",
        v3SiteKey: "YOUR_V3_SITEKEY_HERE",
      },
    },
  },
  recaptcha: {
    enterprise: true,
  },
});
```


## Sitemap

See the full [sitemap](https://dansnow.github.io/vue-recaptcha/sitemap.md) for all pages.
