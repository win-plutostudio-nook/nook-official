import assert from "node:assert/strict";
import test from "node:test";
import site from "./worker.mjs"; const macIntelFallback="1.2.4";
test("the archived Intel link stays on the last signed DMG", async () => {
  const value = { version: "2.0.0", macIntelFallback, files: {} };
  const RELEASES = {
    get: async () => ({ json: async () => value }),
    head: async (key) => {
      assert.equal(key, "v1.2.4/Nook_1.2.4_x64.dmg");
      return { size: 10, httpEtag: '"test"' };
    },
  };
  const request = new Request(
    "https://nook.plutostudio.win/download/mac-intel",
    { method: "HEAD" },
  );
  const result = await site.fetch(request, { RELEASES });
  assert.equal(result.status, 200);
  assert.match(
    result.headers.get("Content-Disposition"),
    /Nook_1\.2\.4_x64\.dmg/,
  );
});
