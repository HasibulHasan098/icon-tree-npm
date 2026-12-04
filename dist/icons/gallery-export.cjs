const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "gallery-export" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
