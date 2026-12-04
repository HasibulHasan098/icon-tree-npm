const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "usd-coin-(usdc)", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
