const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "dribbble" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
