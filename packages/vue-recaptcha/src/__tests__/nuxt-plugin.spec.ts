import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createApp } from "vue";
import { useRecaptchaContext } from "../composables/context";
import enterprisePlugin from "../nuxt-enterprise-plugin";
import plugin from "../nuxt-plugin";

const { useHead, config } = vi.hoisted(() => ({
  useHead: vi.fn(),
  config: { loaderOptions: undefined as Record<string, unknown> | undefined },
}));

vi.mock("#imports", () => ({
  defineNuxtPlugin: (setup: unknown) => setup,
  useRuntimeConfig: () => ({
    public: { recaptcha: { v2SiteKey: "v2-key", v3SiteKey: "v3-key", ...config } },
  }),
  useHead,
}));

type Plugin = (nuxtApp: { vueApp: ReturnType<typeof createApp> }) => void;

describe("Nuxt plugins", () => {
  beforeEach(() => {
    useHead.mockClear();
    config.loaderOptions = undefined;
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  // spectra-scenario: nuxt-integration / Production build with no other head usage
  // spectra-scenario: nuxt-integration / Enterprise plugin
  it.each([
    ["standard", plugin, "https://www.google.com/recaptcha/api.js?"],
    ["enterprise", enterprisePlugin, "https://www.google.com/recaptcha/enterprise.js?"],
  ])("%s plugin adds the script through Nuxt's useHead", (_name, setup, url) => {
    (setup as unknown as Plugin)({ vueApp: createApp({}) });

    expect(useHead).toHaveBeenCalledTimes(1);
    expect(useHead).toHaveBeenCalledWith(
      expect.objectContaining({
        script: [
          expect.objectContaining({
            key: "vue-recaptcha",
            src: expect.stringContaining(url),
            async: true,
            defer: true,
          }),
        ],
      }),
    );
  });

  it.each([
    [{ useRecaptchaNet: true }, "https://www.recaptcha.net/recaptcha/enterprise.js?"],
    [{ recaptchaApiURL: "https://example.com/custom.js" }, "https://example.com/custom.js?"],
  ])("enterprise plugin respects loaderOptions %o", (loaderOptions, url) => {
    config.loaderOptions = loaderOptions;

    (enterprisePlugin as unknown as Plugin)({ vueApp: createApp({}) });

    expect(useHead.mock.calls[0][0].script[0].src).toContain(url);
  });

  // With SSR the script tag is in the HTML, so it can run before the onload callback exists
  it("enterprise plugin is ready when the script was loaded before the app", async () => {
    vi.stubGlobal("grecaptcha", { enterprise: { execute: vi.fn() } });
    const vueApp = createApp({});

    (enterprisePlugin as unknown as Plugin)({ vueApp });

    const { isReady } = vueApp.runWithContext(() => useRecaptchaContext());
    await vi.waitFor(() => expect(isReady.value).toBe(true));
  });
});
