import {
  radar_default
} from "../chunk-V7GMIO4U.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/radar.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(radar_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "radar", loadAnimation, ...props });
}
export {
  IconEntry as default
};
