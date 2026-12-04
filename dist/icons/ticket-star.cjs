const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "ticket-star" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
