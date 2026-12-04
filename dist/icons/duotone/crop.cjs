const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "crop", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
