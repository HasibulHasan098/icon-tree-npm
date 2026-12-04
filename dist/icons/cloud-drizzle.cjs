const React = require("react");
const Icon = require("../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "cloud-drizzle" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
