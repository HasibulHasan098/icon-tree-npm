const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "battery-23full" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
