import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import test from "node:test";

const projectRoot = process.cwd();

test("PWA manifest declares a root-scoped standalone app", () => {
  const manifest = JSON.parse(readFileSync(join(projectRoot, "public", "manifest.json"), "utf8"));
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.start_url, "/");
  assert.equal(manifest.scope, "/");
  assert.equal(manifest.icons.find((icon: { sizes: string }) => icon.sizes === "192x192")?.src, "/icons/icon-192.png");
  assert.equal(manifest.icons.find((icon: { sizes: string }) => icon.sizes === "512x512")?.src, "/icons/icon-512.png");
});

test("service worker has versioned caching and update cleanup", () => {
  const worker = readFileSync(join(projectRoot, "public", "sw.js"), "utf8");
  assert.match(worker, /smart-swim-health-v1/);
  assert.match(worker, /addEventListener\("install"/);
  assert.match(worker, /addEventListener\("activate"/);
  assert.match(worker, /caches\.delete/);
  assert.match(worker, /addEventListener\("fetch"/);
  assert.match(worker, /media\.post\.rvohealth\.io/);
  assert.match(worker, /workoutguru\.fit/);
});
