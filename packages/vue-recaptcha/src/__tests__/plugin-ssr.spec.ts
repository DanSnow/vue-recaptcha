// @vitest-environment node
import { AsyncLocalStorage } from "node:async_hooks";
import { setTimeout } from "node:timers/promises";
import { setFlagsFromString } from "node:v8";
import { runInNewContext } from "node:vm";
import { expect, it } from "vitest";
import { createSSRApp } from "vue";
import { createPlugin } from "../plugin";

setFlagsFromString("--expose-gc");
const gc: () => void = runInNewContext("gc");

// https://github.com/DanSnow/vue-recaptcha/issues/1664
it("does not keep the request in memory after SSR", async () => {
  const plugin = createPlugin();
  // Nuxt's `experimental.asyncContext` keeps the current request in an AsyncLocalStorage
  const asyncContext = new AsyncLocalStorage<object>();

  function handleRequest(install: boolean) {
    const request = {};
    asyncContext.run(request, () => {
      const app = createSSRApp({});
      if (install) app.use(plugin, { v2SiteKey: "key" });
    });
    return new WeakRef(request);
  }

  const withoutPlugin = handleRequest(false);
  const withPlugin = handleRequest(true);

  // A WeakRef keeps its target until the current job ends
  await setTimeout(0);
  gc();

  expect(withoutPlugin.deref()).toBeUndefined();
  expect(withPlugin.deref()).toBeUndefined();
});
