import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  extends: "docus",
  site: {
    url: "https://dansnow.github.io",
  },
  app: {
    baseURL: "/vue-recaptcha/",
  },
  modules: ["@vueuse/nuxt", ["vue-recaptcha/nuxt", { _globalComponent: true }]],
  robots: { robotsTxt: false },
  runtimeConfig: {
    public: {
      recaptcha: {
        v2SiteKey: "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI",
        v3SiteKey: "6LejC9kZAAAAAFQyq2IjCq0eK4g88GkixXr4_BGs",
      },
    },
  },
});
