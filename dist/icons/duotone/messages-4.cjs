const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "messages-4", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
