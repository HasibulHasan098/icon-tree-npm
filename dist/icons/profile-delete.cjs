const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "profile-delete" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
