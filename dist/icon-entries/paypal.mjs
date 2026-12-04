import {
  paypal_default
} from "../chunk-HUZGMIAC.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/paypal.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(paypal_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "paypal", loadAnimation, ...props });
}
export {
  IconEntry as default
};
