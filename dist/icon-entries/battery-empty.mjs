import {
  battery_empty_default
} from "../chunk-YMLH6LQT.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/battery-empty.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(battery_empty_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "battery-empty", loadAnimation, ...props });
}
export {
  IconEntry as default
};
