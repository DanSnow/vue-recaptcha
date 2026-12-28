---
title: "ChallengeV3"
canonical_url: "https://dansnow.github.io/vue-recaptcha/components/challenge-v3"
---
# ChallengeV3

<badge>

v3

</badge>

Create reCAPTCHA v3 challenge

<tabs>
<tabs-item label="Preview">
<challenge-v3-demo>



</challenge-v3-demo>
</tabs-item>

<tabs-item label="Code">

```vue
<script lang="ts" setup>
const response = ref();
</script>

<template>
  <div>
    <ChallengeV3 v-model="response" action="submit">
      <PrimaryButton>{{
        response ? `Get response: ${response.slice(0, 6)}...` : "click me"
      }}</PrimaryButton>
    </ChallengeV3>
  </div>
</template>
```

</tabs-item>
</tabs>

## Props

| **key** | **type** | **default** | **description** |
| --- | --- | --- | --- |
| `action` | string |  | The `action` for reCAPTCHA v3 |
| `as` | string | `'div'` | What element to render |
| `autoExecute` | boolean | `true` | Should vue-recaptcha execute challenge on click, if you set it to `false` you'll need to call the `execute` method in the slot |

## `v-model`

| **key** | **type** | **description** |
| --- | --- | --- |
| `modelValue` | string | The reCAPTCHA response |

## Slots

### default

This is the position that usually place a your submit button. When click on the content, `ChallengeV3` will automatically execute the reCAPTCHA challenge by default

#### Slot API

```typescript
interface SlotApi {
  /**
   * reCAPTCHA v3 response
   */
  response: string | undefined;
  /**
   * execute reCAPTCHA v3 challenge
   */
  execute: () => Promise<string>;
}
```


## Sitemap

See the full [sitemap](https://dansnow.github.io/vue-recaptcha/sitemap.md) for all pages.
