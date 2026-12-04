import {
  monero_xmr_default
} from "../../chunk-RRWEUXUD.mjs";
import {
  IconRenderer
} from "../../chunk-T6KG3RXQ.mjs";

// src/icon-entries/duotone/monero-xmr.tsx
import React from "react";
var loadAnimation = () => Promise.resolve(monero_xmr_default);
function IconEntry(props) {
  return /* @__PURE__ */ React.createElement(IconRenderer, { id: "duotone/monero-xmr", loadAnimation, ...props });
}
export {
  IconEntry as default
};
