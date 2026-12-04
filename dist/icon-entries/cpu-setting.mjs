import {
  cpu_setting_default
} from "../chunk-ND2SIRSG.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/cpu-setting.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(cpu_setting_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "cpu-setting", loadAnimation, ...props });
}
export {
  IconEntry as default
};
