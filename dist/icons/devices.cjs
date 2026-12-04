const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "devices" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
