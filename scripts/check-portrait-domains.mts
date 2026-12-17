import assert from "node:assert/strict";
import { AsyncLocalStorage } from "node:async_hooks";
import nextConfig from "../apps/astra-web/next.config.js";

Object.assign(globalThis, { AsyncLocalStorage });
const { unstable_getResponseFromNextConfig: run } = await import("next/experimental/testing/server.js");
for (const host of ["astraportrait.com", "www.astraportrait.com", "astraportrait.app", "alpha.astraportrait.com"]) {
  const gallery = host === "astraportrait.com" || host === "www.astraportrait.com";
  const check = (path: string) => run({ url: "https://" + host + path, headers: { host }, nextConfig });
  const home = await check("/");
  assert.equal(home.headers.get("x-middleware-rewrite"), gallery ? "https://" + host + "/luminous/index.html" : null);
  for (const section of ["login", "admin", "journey", "library", "reports", "stars", "self", "allies", "gifts", "charts"]) {
    for (const suffix of ["", "/example?from=bookmark"]) {
      const path = "/" + section + suffix;
      const response = await check(path);
      assert.equal(response.headers.get("location"), gallery ? "https://astraportrait.app" + path : null);
    }
  }
  for (const path of ["/api/auth/get-session", "/api/cron/owner-notifications", "/luminous/assets/universe.webp"]) {
    const response = await check(path);
    assert.equal(response.headers.get("location"), null);
    assert.equal(response.headers.get("x-middleware-rewrite"), null);
  }
}
console.log("Gallery, Astra, bookmarks, API and asset routing passed.");
