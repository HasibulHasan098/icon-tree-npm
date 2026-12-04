const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "lock-slash" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
