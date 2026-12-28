---
title: "Checkbox"
canonical_url: "https://dansnow.github.io/vue-recaptcha/components/checkbox"
---
# Checkbox

<badge>

v2

</badge>

Insert reCAPTCHA v2 checkbox

<tabs>
<tabs-item label="Preview">
<checkbox-demo>



</checkbox-demo>
</tabs-item>

<tabs-item label="Code">

```vue
<script setup lang="ts">
const theme = ref<"light" | "dark">("light");
const response = ref();
</script>

<template>
  <div>
    <ThemeButton v-model="theme" @click="response = ''" />
    <div>{{ response ? "Verified" : "Please click the checkbox" }}</div>
    <Checkbox :key="theme" v-model="response" :theme="theme" />
  </div>
</template>
```

</tabs-item>
</tabs>

## Props

| **key** | **type** | **default** | **description** |
| --- | --- | --- | --- |
| `as` | string | `'div'` | What element to render |
| `theme` | `'light' \| 'dark'` | `'light'` | Theme for reCAPTCHA checkbox |
| `size` | `'normal' \| 'compact'` | `'normal'` | Size for the reCAPTCHA checkbox |

## `v-model`

| **key** | **type** | **description** |
| --- | --- | --- |
| `modelValue` | string | The reCAPTCHA response |
| `widgetId` | string | Widget id for reCAPTCHA checkbox |

### About `modelValue`

You can set `modelValue` to `null` or empty string to reset reCAPTCHA checkbox.


## Sitemap

See the full [sitemap](https://dansnow.github.io/vue-recaptcha/sitemap.md) for all pages.
