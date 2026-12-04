const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "finger-cricle", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
