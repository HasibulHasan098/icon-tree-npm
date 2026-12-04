const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "chart-success" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
