import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";
import { fs } from "zx";

const __dirname = dirname(fileURLToPath(import.meta.url));

it("should generate content", async () => {
  const contentPath = resolve(__dirname, "../dist/__nuxt_content");
  const stat = await fs.stat(contentPath);
  expect(stat.isDirectory()).toBe(true);
  const files = await fs.readdir(contentPath);
  expect(files.length).toBeGreaterThan(0);
});
