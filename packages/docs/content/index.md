---
title: vue-recaptcha document
navigation: false
layout: page
---

::u-page-hero
---
links:
  - label: Get Started
    to: /guide
    color: primary
  - label: Open on GitHub →
    to: https://github.com/DanSnow/vue-recaptcha
    target: _blank
    color: neutral
    variant: subtle
---

#title
vue-recaptcha

#description
Make Google's reCAPTCHA easy to use in Vue.js/Nuxt.js
::

::u-page-section
:::div{class="w-full max-w-md mx-auto"}
::::tabs
:::::tabs-item{label="Preview"}
::::::div{class="flex justify-center"}
:recaptcha-checkbox
::::::
:::::

:::::tabs-item{label="Code"}
```vue
<script setup>
// Nuxt: skip the import and
// use <RecaptchaCheckbox />
import { Checkbox } from "vue-recaptcha";
</script>

<template>
  <Checkbox />
</template>
```
:::::
::::
:::

:::card-group
::::card
---
title: reCAPTCHA v2
---
The "I'm not a robot" checkbox
::::

::::card
---
title: reCAPTCHA v3
---
Determinate if user is human without interrupt the user flow
::::

::::card
---
title: Nuxt integration
---
Use reCAPTCHA in Nuxt.js
::::
:::
::
