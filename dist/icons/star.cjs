const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "star" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
