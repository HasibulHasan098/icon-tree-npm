const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "link-4" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
