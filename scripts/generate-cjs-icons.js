const fs = require("fs");
const path = require("path");

const names = JSON.parse(fs.readFileSync(path.resolve(__dirname, "icon-names.json"), "utf8"));
const output = path.resolve(__dirname, "../dist/icons");
fs.mkdirSync(output, { recursive: true });

for (const name of names) {
  const component = `const React = require("react");\nconst Icon = require("../index.js").Icon;\n\nfunction IconEntry(props) {\n  return React.createElement(Icon, { ...props, id: ${JSON.stringify(name)} });\n}\n\nmodule.exports = IconEntry;\nmodule.exports.default = IconEntry;\n`;
  fs.writeFileSync(path.join(output, `${name}.cjs`), component, "utf8");
}

console.log(`Generated ${names.length} CommonJS icon entry points.`);

const duoFile = path.resolve(__dirname, "icon-names-duotone.json");
if (fs.existsSync(duoFile)) {
  const duoNames = JSON.parse(fs.readFileSync(duoFile, "utf8"));
  const duoOut = path.join(output, "duotone");
  fs.mkdirSync(duoOut, { recursive: true });
  for (const name of duoNames) {
    const component = `const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: ${JSON.stringify(name)}, type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
`;
    fs.writeFileSync(path.join(duoOut, `${name}.cjs`), component, "utf8");
  }
  console.log(`Generated ${duoNames.length} duotone CommonJS icon entry points.`);
}
