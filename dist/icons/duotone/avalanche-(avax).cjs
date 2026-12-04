const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "avalanche-(avax)", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
