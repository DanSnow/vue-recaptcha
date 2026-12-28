import { beforeEach, describe, expect, it, vi } from "vitest";
import { createApp } from "vue";
import enterprisePlugin from "../nuxt-enterprise-plugin";
import plugin from "../nuxt-plugin";

const { useHead } = vi.hoisted(() => ({ useHead: vi.fn() }));

vi.mock("#imports", () => ({
  defineNuxtPlugin: (setup: unknown) => setup,
  useRuntimeConfig: () => ({
    public: { recaptcha: { v2SiteKey: "v2-key", v3SiteKey: "v3-key" } },
  }),
  useHead,
}));

type Plugin = (nuxtApp: { vueApp: ReturnType<typeof createApp> }) => void;

describe("Nuxt plugins", () => {
  beforeEach(() => {
    useHead.mockClear();
  });

  // spectra-scenario: nuxt-integration / Production build with no other head usage
  // spectra-scenario: nuxt-integration / Enterprise plugin
  it.each([
    ["standard", plugin],
    ["enterprise", enterprisePlugin],
  ])("%s plugin adds the script through Nuxt's useHead", (_name, setup) => {
    (setup as unknown as Plugin)({ vueApp: createApp({}) });

    expect(useHead).toHaveBeenCalledTimes(1);
    expect(useHead).toHaveBeenCalledWith(
      expect.objectContaining({
        script: [
          expect.objectContaining({
            key: "vue-recaptcha",
            src: expect.stringContaining("/recaptcha/api.js?"),
            async: true,
            defer: true,
          }),
        ],
      }),
    );
  });
});
