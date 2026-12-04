const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "enjin-coin-(enj)", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
