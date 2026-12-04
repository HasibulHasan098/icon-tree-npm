// Small smoke test. Run after `npm run build`:  npm test
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const root = path.resolve(__dirname, "..");

const lib = require(path.join(root, "dist/index.js"));
const React = require("react");
const { renderToString } = require("react-dom/server");

// 1. ids exposed
assert.ok(lib.iconIds.length === 946, "outline ids");
assert.ok(lib.duotoneIconIds.length > 600 && lib.duotoneIconIds.length < lib.iconIds.length, "duotone ids");
assert.ok(!lib.duotoneIconIds.includes("login"), "pruned icon must not be in duotone");
assert.ok(lib.duotoneIconIds.includes("heart"), "heart in duotone");

// 2. every duotone icon has a file, a stroke + a translucent fill, and stays recolorable
let checked = 0;
for (const id of lib.duotoneIconIds) {
  const j = JSON.parse(fs.readFileSync(path.join(root, "src/icons-duotone", id + ".json"), "utf8"));
  const s = JSON.stringify(j);
  assert.ok(s.includes('"ty":"fl"') && s.includes('"ty":"st"'), `${id}: missing fill/stroke`);
  const re = lib.recolorLottie(j, "#ff0000");
  assert.ok(JSON.stringify(re).includes("[1,0,0,1]"), `${id}: recolor failed`);
  checked++;
}

// 3. per-icon entry points exist for both formats
assert.ok(fs.existsSync(path.join(root, "dist/icon-entries/duotone/heart.mjs")), "esm duotone entry");
const Heart = require(path.join(root, "dist/icons/duotone/heart.cjs"));
assert.strictEqual(typeof Heart, "function", "cjs duotone entry");

// 4. components render without throwing
renderToString(React.createElement(lib.Icon, { id: "heart", type: "duotone", size: 32, color: "#2477d4" }));
renderToString(React.createElement(lib.Icon, { id: "heart" }));
renderToString(React.createElement(Heart, { size: 24 }));

console.log(`OK - ${lib.iconIds.length} outline, ${checked} duotone icons verified; Icon type="duotone" renders.`);
