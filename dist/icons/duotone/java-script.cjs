const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "java-script", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
