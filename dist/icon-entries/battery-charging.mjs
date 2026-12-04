import {
  battery_charging_default
} from "../chunk-4675ONNR.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/battery-charging.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(battery_charging_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "battery-charging", loadAnimation, ...props });
}
export {
  IconEntry as default
};
