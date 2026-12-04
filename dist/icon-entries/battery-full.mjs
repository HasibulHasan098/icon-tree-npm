import {
  battery_full_default
} from "../chunk-DOHRVA2P.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/battery-full.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(battery_full_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "battery-full", loadAnimation, ...props });
}
export {
  IconEntry as default
};
