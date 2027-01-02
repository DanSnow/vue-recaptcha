import type { App } from "vue";
// @ts-expect-error no types
import { defineNuxtPlugin, useRuntimeConfig } from "#imports";
import { normalizeOptions } from "./composables/context";
import { createPlugin } from "./plugin";
import { checkRecaptchaLoad, getRecaptchaApiURL } from "./script-manager/common";
import { nuxtScriptLoader } from "./script-manager/nuxt";

import { getEnterpriseRecaptcha } from "./utils";

export default defineNuxtPlugin(({ vueApp }: { vueApp: App }) => {
  const {
    public: { recaptcha },
  } = useRuntimeConfig();
  const options = {
    ...recaptcha,
    loaderOptions: {
      ...recaptcha.loaderOptions,
      recaptchaApiURL: getRecaptchaApiURL("enterprise.js", recaptcha.loaderOptions),
    },
  };
  vueApp.use(
    createPlugin([
      {
        scriptLoader: nuxtScriptLoader,
        getRecaptcha: getEnterpriseRecaptcha,
        _scriptLoaded: true,
      },
    ]),
    options,
  );
  // `enterprise.js` only defines `grecaptcha.enterprise`, which the check in the plugin doesn't look at
  checkRecaptchaLoad(() => window.grecaptcha?.enterprise);

  nuxtScriptLoader(normalizeOptions(options).loaderOptions)();
});
