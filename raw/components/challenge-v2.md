---
title: "ChallengeV2"
canonical_url: "https://dansnow.github.io/vue-recaptcha/components/challenge-v2"
---
# ChallengeV2

<badge>

v2

</badge>

Create invisible reCAPTCHA v2

<tabs>
<tabs-item label="Preview">
<challenge-v2-demo>



</challenge-v2-demo>
</tabs-item>

<tabs-item label="Code">

```vue
<script setup lang="ts">
import { RecaptchaV2State } from "#recaptcha";

const map = {
  [RecaptchaV2State.Init]: "Click to Challenge",
  [RecaptchaV2State.Verified]: "Verified",
  [RecaptchaV2State.Expired]: "Expired",
  [RecaptchaV2State.Error]: "Error",
};

const response = ref();
</script>

<template>
  <ChallengeV2 v-slot="{ state }" v-model="response">
    <PrimaryButton
      >{{ map[state] }}{{ response ? ` ${response.slice(0, 6)}...` : "" }}</PrimaryButton
    >
  </ChallengeV2>
</template>
```

</tabs-item>
</tabs>

## Props

| **key** | **type** | **default** | **description** |
| --- | --- | --- | --- |
| `as` | string | `'div'` | What element to render |
| `badge` | `'bottomright' \| 'bottomleft' \| 'inline'` | `'bottomright'` | Control the position of the badge that display the info about invisible reCAPTCHA |
| `autoExecute` | boolean | `true` | Should vue-recaptcha execute challenge on click, if you set it to `false` you'll need to call the `execute` method in the slot |

## `v-model`

| **key** | **type** | **description** |
| --- | --- | --- |
| `modelValue` | string | The reCAPTCHA response |
| `widgetId` | string | Widget id for reCAPTCHA checkbox |

### About `modelValue`

You can set `modelValue` to `null` or empty string to reset reCAPTCHA checkbox.

## About the visible Badge for invisible reCAPTCHA

You should be able to see the reCAPTCHA badge in the bottom right corner of this page. It is a mark displayed by Google when you use invisible reCAPTCHA. You can add the following CSS code to hide it.

```css
.grecaptcha-badge {
  visibility: hidden;
}
```

Please note that, according to Google's requirements, you will need to explicitly state that you are using reCAPTCHA. For more information, you can refer to this [link](https://developers.google.com/recaptcha/docs/faq#id-like-to-hide-the-recaptcha-badge.-what-is-allowed)

## Slots

### default

This is the position that usually place a your submit button. When click on the content, `ChallengeV2` will automatically execute the reCAPTCHA challenge by default

#### Slot API

```typescript
interface SlotApi {
  /**
   * widget id
   */
  widgetId: WidgetID | undefined;
  /**
   * reCAPTCHA state
   */
  state: RecaptchaV2State;

  isError: boolean;
  isExpired: boolean;
  isVerified: boolean;

  /**
   * reset reCAPTCHA
   */
  reset: () => void;
  /**
   * execute challenge
   */
  execute: () => void;
}
```

### `RecaptchaV2State`

```ts
export enum RecaptchaV2State {
  Init = "init",
  Verified = "verified",
  Expired = "expired",
  Error = "error",
}
```

<mermaid>

flowchart TD
Init -->|Challenge| Verified
Init -->|Challenge| Error
Verified -->|Challenge expired| Expired
Error -->|Reset| Init
Verified -->|Reset| Init
Expired -->|Reset| Init

</mermaid>


## Sitemap

See the full [sitemap](https://dansnow.github.io/vue-recaptcha/sitemap.md) for all pages.
