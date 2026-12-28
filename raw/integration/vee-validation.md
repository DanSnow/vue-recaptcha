---
title: "Vee Validation"
description: "Vee Validate is a plugin for form validation."
canonical_url: "https://dansnow.github.io/vue-recaptcha/integration/vee-validation"
---
# Vee Validation

> Vee Validate is a plugin for form validation.

[Vee Validate](https://vee-validate.logaretm.com/v4/) is a plugin for form validation.

### Confirm user has clicked the checkbox before submit

<tabs>
<tabs-item label="Preview">
<vee-validate-checkbox>



</vee-validate-checkbox>
</tabs-item>

<tabs-item label="Code">

```vue
<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import * as yup from "yup";

const { handleSubmit } = useForm({
  validationSchema: yup.object({
    name: yup.string().required(),
    recaptcha: yup.string().required("Please verify you are human"),
  }),
});

const { value: nameValue, errorMessage: nameError } = useField("name");
const { value: recaptchaValue, errorMessage: recaptchaError } = useField<string>("recaptcha");

const onSubmit = handleSubmit((values) => {
  console.log(values);
});
</script>

<template>
  <form class="flex flex-col gap-2" @submit="onSubmit">
    <div>
      <input
        v-model="nameValue"
        class="border border-blue-400 p-1"
        type="text"
        placeholder="Your name"
      />
      <div v-if="nameError" class="text-red-400">
        {{ nameError }}
      </div>
    </div>
    <div>
      <RecaptchaCheckbox v-model="recaptchaValue" />
      <div v-if="recaptchaError" class="text-red-400">
        {{ recaptchaError }}
      </div>
    </div>
    <div>
      <PrimaryButton type="submit"> Submit </PrimaryButton>
    </div>
  </form>
</template>
```

</tabs-item>
</tabs>

### Execute challenge when user submit form

<tabs>
<tabs-item label="Preview">
<vee-validate-invisible>



</vee-validate-invisible>
</tabs-item>

<tabs-item label="Code">

```vue
<script setup lang="ts">
import { useField, useForm } from "vee-validate";
import * as yup from "yup";
import { until } from "@vueuse/core";

const { handleSubmit } = useForm({
  validationSchema: yup.object({
    name: yup.string().required(),
  }),
});

const { value: nameValue, errorMessage: nameError } = useField("name");

const response = ref();

const onSubmit = handleSubmit(async (values) => {
  await until(response).changed();
  console.log({ ...values, response: response.value });
});
</script>

<template>
  <form class="flex flex-col gap-2" @submit="onSubmit">
    <div>
      <input
        v-model="nameValue"
        class="border border-blue-400 p-1"
        type="text"
        placeholder="Your name"
      />
      <div v-if="nameError" class="text-red-400">
        {{ nameError }}
      </div>
    </div>
    <div>
      <RecaptchaChallengeV2 v-model="response">
        <PrimaryButton type="submit"> Submit </PrimaryButton>
      </RecaptchaChallengeV2>
    </div>
  </form>
</template>
```

</tabs-item>
</tabs>


## Sitemap

See the full [sitemap](https://dansnow.github.io/vue-recaptcha/sitemap.md) for all pages.
