import {
  bluetooth_default
} from "../chunk-XV2SHVIK.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/bluetooth.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(bluetooth_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "bluetooth", loadAnimation, ...props });
}
export {
  IconEntry as default
};
