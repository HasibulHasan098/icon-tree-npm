const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "building-3" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
