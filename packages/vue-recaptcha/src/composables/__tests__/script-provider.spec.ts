import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h } from "vue";
import { createPlugin } from "../../plugin";
import { useRecaptchaProvider } from "../script-provider";

const warn = vi.hoisted(() => vi.fn());
vi.mock("../../utils", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../utils")>()),
  warn,
}));

function setup(autoLoaded: boolean, calls: number) {
  const load = vi.fn();
  const plugin = createPlugin([{ scriptLoader: () => load, _scriptLoaded: autoLoaded }]);
  mount(
    defineComponent({
      setup() {
        for (let i = 0; i < calls; i++) useRecaptchaProvider();
        return () => h("div");
      },
    }),
    { global: { plugins: [[plugin, { v2SiteKey: "key" }]] } },
  );
  return load;
}

describe("useRecaptchaProvider", () => {
  beforeEach(() => warn.mockClear());

  it("loads the script once", () => {
    expect(setup(false, 1)).toHaveBeenCalledOnce();
    expect(warn).not.toHaveBeenCalled();
  });

  it("does not warn or reload on the first call after auto loading", () => {
    expect(setup(true, 1)).not.toHaveBeenCalled();
    expect(warn).not.toHaveBeenCalled();
  });

  it.each([true, false])("warns on a repeated call (auto loaded: %s)", (autoLoaded) => {
    setup(autoLoaded, 2);
    expect(warn).toHaveBeenCalledOnce();
  });
});
