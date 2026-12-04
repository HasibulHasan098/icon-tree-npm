const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "binance-usd-(busd)", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
