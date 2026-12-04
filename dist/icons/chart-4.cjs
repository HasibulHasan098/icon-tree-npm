const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "chart-4" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
