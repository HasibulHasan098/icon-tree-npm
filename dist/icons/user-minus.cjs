const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "user-minus" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
