const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "Property 1=linear, Property 2=math" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
