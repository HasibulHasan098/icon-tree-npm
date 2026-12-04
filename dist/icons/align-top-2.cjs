const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "align-top-2" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
