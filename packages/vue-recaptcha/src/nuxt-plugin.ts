import type { App } from "vue";
// @ts-expect-error no types
import { defineNuxtPlugin, useRuntimeConfig } from "#imports";
import { normalizeOptions } from "./composables/context";
import { createPlugin } from "./plugin";

import { nuxtScriptLoader } from "./script-manager/nuxt";

export default defineNuxtPlugin(({ vueApp }: { vueApp: App }) => {
  const {
    public: { recaptcha },
  } = useRuntimeConfig();
  vueApp.use(
    createPlugin([
      {
        scriptLoader: nuxtScriptLoader,
        _scriptLoaded: true,
      },
    ]),
    recaptcha,
  );

  nuxtScriptLoader(normalizeOptions(recaptcha).loaderOptions)();
});
