import {
  info_circle_default
} from "../chunk-GS32NB4K.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/info-circle.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(info_circle_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "info-circle", loadAnimation, ...props });
}
export {
  IconEntry as default
};
