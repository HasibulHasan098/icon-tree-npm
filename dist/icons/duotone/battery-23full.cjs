const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "battery-23full", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
