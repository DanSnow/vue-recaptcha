---
title: "Nuxt"
canonical_url: "https://dansnow.github.io/vue-recaptcha/guide/nuxt"
---
# Nuxt

<warning>

When using vue-recaptcha in Nuxt, please try to utilize Nuxt's auto import feature as much as possible to avoid potential bugs.

</warning>

vue-recaptcha supports Nuxt.js out of the box.

```ts
defineNuxtConfig({
  modules: ["vue-recaptcha/nuxt"],
});
```

<caution>

Please noticed that to prevent from conflict with your components, vue-recaptcha's Nuxt integration has renaming the following components

</caution>

| **Original name** | **Renamed to** |
| --- | --- |
| `Checkbox` | `RecaptchaCheckbox` |
| `ChallengeV2` | `RecaptchaChallengeV2` |
| `ChallengeV3` | `RecaptchaChallengeV3` |

## Options

You can pass options to the module by adding a `recaptcha` key to your `nuxt.config.js` file in `runtimeConfig.public`.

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
});
```

## Enterprise

If you are using reCAPTCHA Enterprise, you can use the `recaptcha` key in `nuxt.config` to enable the enterprise version support.

<warning>

Enterprise version support is experimental and may be changed in the future.

</warning>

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

## Manually Install Plugin

If you want to take full control of the plugin, you can manually install the plugin by adding the following code to your `nuxt.config.js` file.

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
    plugin: false,
  },
});
```

Then you will need to manually set up the plugin by creating a file named `recaptcha.ts` in your `plugins` directory.

```ts
import VueRecaptchaPlugin from "vue-recaptcha";

export default defineNuxtPlugin(({ vueApp }) => {
  const {
    public: { recaptcha },
  } = useRuntimeConfig();
  vueApp.use(VueRecaptchaPlugin, recaptcha);
});
```


## Sitemap

See the full [sitemap](https://dansnow.github.io/vue-recaptcha/sitemap.md) for all pages.
