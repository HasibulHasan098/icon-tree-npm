import {
  wifi_square_default
} from "../chunk-OIHCA6W5.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/wifi-square.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(wifi_square_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "wifi-square", loadAnimation, ...props });
}
export {
  IconEntry as default
};
