import type { App } from "vue";
// @ts-expect-error no types
import { defineNuxtPlugin, useRuntimeConfig } from "#imports";
import { normalizeOptions } from "./composables/context";
import { createPlugin } from "./plugin";
import { nuxtScriptLoader } from "./script-manager/nuxt";

import { getEnterpriseRecaptcha } from "./utils";

export default defineNuxtPlugin(({ vueApp }: { vueApp: App }) => {
  const {
    public: { recaptcha },
  } = useRuntimeConfig();
  vueApp.use(
    createPlugin([
      {
        scriptLoader: nuxtScriptLoader,
        getRecaptcha: getEnterpriseRecaptcha,
        _scriptLoaded: true,
      },
    ]),
    recaptcha,
  );

  nuxtScriptLoader(normalizeOptions(recaptcha).loaderOptions)();
});
