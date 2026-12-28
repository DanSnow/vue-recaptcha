// @ts-expect-error no types
import { useHead } from "#imports";
import type { ScriptLoaderOptions } from "./common";
import { defineScriptLoader } from "./common";
import { recaptchaHeadInput } from "./head-input";

/**
 * Nuxt creates its head instance lazily in the browser, on the first call to its own `useHead`.
 * Calling `@unhead/vue` directly throws when a plugin runs before that.
 */
export const nuxtScriptLoader = defineScriptLoader((options: ScriptLoaderOptions) => {
  return () => {
    useHead(recaptchaHeadInput(options));
  };
});
