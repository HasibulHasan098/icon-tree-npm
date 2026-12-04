import {
  cpu_charge_default
} from "../chunk-LXGZJQRU.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/cpu-charge.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(cpu_charge_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "cpu-charge", loadAnimation, ...props });
}
export {
  IconEntry as default
};
