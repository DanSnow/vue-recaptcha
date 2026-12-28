import type { ScriptLoaderOptions } from "./common";
import { toQueryString } from "./common";

/**
 * The head tags which load reCAPTCHA, shared by every `useHead` based loader
 */
export function recaptchaHeadInput(options: ScriptLoaderOptions) {
  return {
    link: [
      {
        key: "vue-recaptcha-google",
        rel: "preconnect" as const,
        href: options.useRecaptchaNet ? "https://www.recaptcha.net" : "https://www.google.com",
      },
      {
        key: "vue-recaptcha-gstatic",
        rel: "preconnect" as const,
        href: "https://www.gstatic.com",
        crossorigin: "" as const,
      },
    ],
    script: [
      {
        key: "vue-recaptcha",
        src: `${options.recaptchaApiURL}?${toQueryString(options.params)}`,
        async: true,
        defer: true,
        nonce: options.nonce,
      },
    ],
  };
}
