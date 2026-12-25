const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const test = require("node:test");

// Run with node --test after npm run build.
test("the built homepage has single, navigable anchors for internal links", () => {
  const html = readFileSync(join(__dirname, "../.next/server/pages/index.html"), "utf8");
  const anchors = html.match(/<a\b[^>]*>.*?<\/a>/gs) || [];

  for (const path of ["/", "/education", "/analytics"]) {
    const links = anchors.filter((link) => link.includes(`href="${path}"`));
    assert.ok(links.length, `Missing link to ${path}`);
    for (const link of links) {
      assert.equal(link.match(/<a\b/g).length, 1, `Nested anchor for ${path}`);
    }
  }
});
