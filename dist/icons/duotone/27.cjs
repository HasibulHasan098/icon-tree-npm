const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "27", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
