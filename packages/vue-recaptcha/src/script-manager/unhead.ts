import type { ScriptLoaderOptions } from "./common";
import { useHead } from "@unhead/vue";
import { defineScriptLoader } from "./common";
import { recaptchaHeadInput } from "./head-input";

export const unheadScriptLoader = defineScriptLoader((options: ScriptLoaderOptions) => {
  return () => {
    useHead(recaptchaHeadInput(options));
  };
});
