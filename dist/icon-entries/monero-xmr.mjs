import {
  monero_xmr_default
} from "../chunk-CYW2ZGY2.mjs";
import {
  IconRenderer
} from "../chunk-T6KG3RXQ.mjs";

// src/icon-entries/monero-xmr.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(monero_xmr_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "monero-xmr", loadAnimation, ...props });
}
export {
  IconEntry as default
};
