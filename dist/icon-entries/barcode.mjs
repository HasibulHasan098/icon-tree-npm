import {
  barcode_default
} from "../chunk-HCVO3AL2.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/barcode.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(barcode_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "barcode", loadAnimation, ...props });
}
export {
  IconEntry as default
};
