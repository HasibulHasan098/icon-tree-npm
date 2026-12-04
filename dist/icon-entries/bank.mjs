import {
  bank_default
} from "../chunk-XHAKK6WL.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/bank.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(bank_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "bank", loadAnimation, ...props });
}
export {
  IconEntry as default
};
