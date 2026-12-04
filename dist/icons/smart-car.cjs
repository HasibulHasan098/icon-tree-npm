const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "smart-car" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
