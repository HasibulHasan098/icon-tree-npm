const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "textalign-justifycenter" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
