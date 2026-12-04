const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "sun" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
