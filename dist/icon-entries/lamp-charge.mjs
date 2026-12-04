import {
  lamp_charge_default
} from "../chunk-A542Z7MI.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/lamp-charge.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(lamp_charge_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "lamp-charge", loadAnimation, ...props });
}
export {
  IconEntry as default
};
