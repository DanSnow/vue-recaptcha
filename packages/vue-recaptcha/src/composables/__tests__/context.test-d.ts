import { expectTypeOf, it } from "vitest";
import { normalizeOptions } from "../context";

it("loaderOptions does not require params", () => {
  expectTypeOf(normalizeOptions).toBeCallableWith({
    v2SiteKey: "foo",
    loaderOptions: { useRecaptchaNet: true },
  });
});

it("params does not require render", () => {
  expectTypeOf(normalizeOptions).toBeCallableWith({
    v2SiteKey: "foo",
    loaderOptions: { params: { hl: "zh-TW" } },
  });
});
