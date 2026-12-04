const React = require("react");
const Icon = require("../../index.js").Icon;

function IconEntry(props) {
  return React.createElement(Icon, { ...props, id: "video-play", type: "duotone" });
}

module.exports = IconEntry;
module.exports.default = IconEntry;
